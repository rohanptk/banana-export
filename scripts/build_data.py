"""Turn cached Comtrade JSON (data/raw) into docs/data.json for the app and the deck."""
import json, math, pathlib
from collections import defaultdict

ROOT = pathlib.Path(__file__).resolve().parent.parent
RAW = ROOT / "data" / "raw"
OUT = ROOT / "docs" / "data.json"
INDIA, Y0, Y1 = 699, 2019, 2024
RE_EXPORTERS = {528, 56, 842, 276, 251}  # EU/US hubs: re-export, not producers

names = {p["PartnerCode"]: p["PartnerDesc"] for p in json.loads((ROOT / "data/ref/partners.json").read_text("utf-8-sig"))["results"]}
names.update({r["reporterCode"]: r["reporterDesc"] for r in json.loads((ROOT / "data/ref/reporters.json").read_text("utf-8-sig"))["results"]})
groups = {p["PartnerCode"] for p in json.loads((ROOT / "data/ref/partners.json").read_text("utf-8-sig"))["results"] if p.get("isGroup")}


def rows(name):
    f = RAW / f"{name}.json"
    if not f.exists():
        return []
    # keep only the all-modes / all-customs / no-2nd-partner aggregate row
    return [r for r in json.loads(f.read_text()) if r["motCode"] == 0 and r["customsCode"] == "C00" and r["partner2Code"] == 0]


def by_reporter(name):
    return {r["reporterCode"]: (r["primaryValue"], r["netWgt"] or 0) for r in rows(name) if r["partnerCode"] == 0}


EXPORTERS = sorted({int(f.stem.split("_")[1]) for f in RAW.glob("exp_*_*.json") if f.stem.split("_")[1].isdigit()})
YEARS = range(Y0, Y1 + 1)

# exporter -> year -> partner -> (value, kg)
flows = defaultdict(lambda: defaultdict(dict))
for e in EXPORTERS:
    for y in YEARS:
        for r in rows(f"exp_{e}_{y}"):
            p = r["partnerCode"]
            if p != 0 and p not in groups:
                flows[e][y][p] = (r["primaryValue"], r["netWgt"] or 0)

exp_world = {y: by_reporter(f"exp_world_{y}") for y in YEARS}
imp_world = {y: by_reporter(f"imp_world_{y}") for y in YEARS}
# Late reporters (e.g. Viet Nam, Lao PDR, Cameroon have no 2024 file yet) carry their previous year forward,
# so India's share and rank are not flattered by missing rivals.
carried = defaultdict(list)
for y in YEARS[1:]:
    for c, vk in exp_world[y - 1].items():
        if c not in exp_world[y] and c not in carried[y - 1] and vk[0] > 0:  # one year only
            exp_world[y][c] = vk
            carried[y].append(c)


def latest(e):
    """Latest year an exporter reported by-destination data (some lag a year)."""
    return max((y for y in YEARS if flows[e][y]), default=None)


# ---------- Slide 1: edge ----------
def world_exports(y):
    ex = exp_world[y]
    v = sum(a for a, _ in ex.values())
    vk = [(a, k) for a, k in ex.values() if k > 0 and a / k < 3]  # >$3/kg = weight misreport (Myanmar 2024: $9.43/kg)
    return v, sum(a for a, _ in vk) / sum(k for _, k in vk)


edge_years = []
for y in YEARS:
    if INDIA not in exp_world[y]:
        continue
    wv, wuv = world_exports(y)
    iv, ik = exp_world[y][INDIA]
    ranked = sorted(exp_world[y], key=lambda c: -exp_world[y][c][0])
    producers = [c for c in ranked if c not in RE_EXPORTERS]
    edge_years.append(dict(year=y, india_value=iv, india_kg=ik, world_value=wv, share=iv / wv,
                           rank=ranked.index(INDIA) + 1, producer_rank=producers.index(INDIA) + 1, n_reporters=len(ranked),
                           carried=[names.get(c, str(c)) for c in carried[y]],
                           india_uv=iv / ik, world_uv=wuv))

rca = {}
for y in (Y0, Y1):
    tot = by_reporter(f"total_exp_{y}")
    ex = by_reporter(f"exp_world_{y}")  # same-year only: carried-forward values would mix years
    common = [c for c in ex if c in tot]
    if INDIA in common:
        world_share = sum(ex[c][0] for c in common) / sum(tot[c][0] for c in common)
        rca[y] = (ex[INDIA][0] / tot[INDIA][0]) / world_share

ly = Y1 if exp_world[Y1] else Y1 - 1
top_exporters = [dict(code=c, name=names.get(c, str(c)), value=v, kg=k, uv=v / k if k else None,
                      re_export=c in RE_EXPORTERS, carried=c in carried[ly])
                 for c, (v, k) in sorted(exp_world[ly].items(), key=lambda t: -t[1][0])[:15]]


def dest_shares(e):
    y = latest(e)
    d = flows[e][y]
    tot = sum(v for v, _ in d.values())
    return y, {p: v / tot for p, (v, _) in d.items()}


iy, ish = dest_shares(INDIA)
similarity = []
for e in EXPORTERS:
    if e == INDIA or not latest(e):
        continue
    if sum(v for v, _ in flows[e][latest(e)].values()) < 50e6:  # skip micro-exporters (Kenya $0.1M) that distort ESI
        continue
    ey, esh = dest_shares(e)
    esi = 100 * sum(min(ish.get(p, 0), esh.get(p, 0)) for p in set(ish) | set(esh))
    overlap = sorted(set(ish) & set(esh), key=lambda p: -min(ish[p], esh[p]))[:3]
    similarity.append(dict(code=e, name=names.get(e, str(e)), esi=round(esi, 1), year=ey,
                           re_export=e in RE_EXPORTERS, shared=[names.get(p, str(p)) for p in overlap]))
similarity.sort(key=lambda r: -r["esi"])

# ---------- Slide 2: markets ----------
def market(p, y):
    """Import value/kg = larger of importer's own report and mirror (sum of exporters' shipments, FOB).
    Gulf/Iraq under-report: Iraq reports $50M in 2024 while India alone shipped $147M there."""
    rv, rk = imp_world[y].get(p, (0, 0))
    mv = [flows[e][y][p] for e in EXPORTERS if p in flows[e][y]]
    mv, mk_ = sum(v for v, _ in mv), sum(k for _, k in mv)
    return (rv, rk, "reported") if rv >= mv else (mv, mk_, "mirror")


iyear = latest(INDIA)
partners = {p for e in EXPORTERS for p in flows[e][iyear]} | set(imp_world[iyear])
mk = []
for p in partners:
    if p in groups or p == INDIA:
        continue
    v1, k1, src = market(p, iyear)
    v0, _, _ = market(p, Y0)
    if v1 <= 0:
        continue
    ind, ind_kg = flows[INDIA][iyear].get(p, (0, 0))
    mk.append(dict(code=p, name=names.get(p, str(p)), year=iyear, imports=v1, kg=k1, source=src,
                   uv=v1 / k1 if k1 else None,
                   cagr=(v1 / v0) ** (1 / (iyear - Y0)) - 1 if v0 > 0 else None,
                   india_exports=ind, india_uv=ind / ind_kg if ind_kg else None, india_share=min(ind / v1, 1)))
    mk[-1]["source0"] = market(p, Y0)[2]  # flags CAGRs that mix reported and mirror bases
mk.sort(key=lambda m: -m["imports"])
# candidate pool: the 20 biggest importers plus any market India already ships >$5M to
pool = [m for i, m in enumerate(mk) if (i < 20 or m["india_exports"] > 5e6) and m["uv"] and m["cagr"] is not None]

# Main banana entry port (capital if landlocked), lat/lon from public gazetteers; proxy for freight distance.
COORDS = {842: (40.7, -74.0), 276: (53.55, 9.99), 392: (35.68, 139.69), 156: (31.23, 121.47), 528: (51.92, 4.48),
          251: (49.49, 0.11), 826: (51.51, -0.13), 643: (59.93, 30.34), 380: (44.41, 8.93), 56: (51.22, 4.40),
          124: (45.50, -73.57), 616: (54.35, 18.65), 410: (35.10, 129.04), 724: (39.47, -0.38), 32: (-34.60, -58.38),
          682: (26.43, 50.10), 804: (46.48, 30.72), 12: (36.75, 3.06), 368: (30.03, 47.95), 792: (36.80, 34.63),
          784: (25.01, 55.06), 364: (27.18, 56.27), 860: (41.30, 69.24), 512: (24.36, 56.75), 524: (27.72, 85.32),
          414: (29.37, 47.98), 634: (25.29, 51.53), 48: (26.23, 50.59), 40: (48.21, 16.37), 300: (37.94, 23.65),
          620: (38.72, -9.14), 752: (57.71, 11.97), 484: (19.20, -96.13), 152: (-33.05, -71.62), 554: (-36.85, 174.76),
          4: (34.53, 69.17), 398: (43.24, 76.89), 757: (47.37, 8.54), 203: (50.08, 14.44), 246: (60.17, 24.94)}
MUMBAI = (19.08, 72.88)


def km(a, b):
    la1, lo1, la2, lo2 = map(math.radians, (*a, *b))
    h = math.sin((la2 - la1) / 2) ** 2 + math.cos(la1) * math.cos(la2) * math.sin((lo2 - lo1) / 2) ** 2
    return 2 * 6371 * math.asin(math.sqrt(h))


missing = [m["name"] for m in pool if m["code"] not in COORDS]
assert not missing, f"add coordinates for {missing}"
for m in pool:
    m["dist_km"] = round(km(MUMBAI, COORDS[m["code"]]))
assert 1500 < next(m for m in pool if m["code"] == 784)["dist_km"] < 2200  # Mumbai–Jebel Ali ≈ 1,930 km

india_dest = sorted(({"name": names.get(p, str(p)), "value": v, "kg": k} for p, (v, k) in flows[INDIA][iyear].items()),
                    key=lambda d: -d["value"])[:15]
india_series = {y: exp_world[y][INDIA][0] for y in YEARS if INDIA in exp_world[y]}

data = dict(meta=dict(hs="080390", source="UN Comtrade (public API), HS 080390, values USD FOB/CIF as reported",
                      market_year=iyear, built_from=str(RAW.relative_to(ROOT))),
            edge=dict(years=edge_years, rca=rca, top_exporters=top_exporters, similarity=similarity[:10]),
            markets=dict(pool=pool), india=dict(destinations=india_dest, series=india_series))

assert all(0 <= m["india_share"] <= 1 for m in pool)
assert edge_years and similarity and len(pool) >= 5
OUT.parent.mkdir(exist_ok=True)
OUT.write_text(json.dumps(data, indent=1))
OUT.with_suffix(".js").write_text("window.DATA = " + json.dumps(data) + ";")  # lets index.html work from file:// too
print(f"wrote {OUT}: {len(pool)} markets, latest edge year {edge_years[-1]['year']}")
for k in ("year", "india_value", "share", "rank", "producer_rank", "carried", "india_uv", "world_uv"):
    print(" ", k, edge_years[-1][k])
print("  RCA", rca)
print("  similarity", [(s["name"], s["esi"]) for s in similarity[:6]])
for m in pool:
    print(f"  {m['name'][:22]:22} {m['imports']/1e6:8.1f}M uv={m['uv']:.2f} cagr={m['cagr']:+.1%} india={m['india_share']:.1%} {m['source']} {m['dist_km']}km")
