"""Pull HS 080390 (bananas excl. plantains) data from the UN Comtrade public preview API.
Caches every response in data/raw/ so reruns only fetch what's missing.
shortcut: public preview = 1 period & 500 rows per call; switch to a keyed API if rows hit 500.
"""
import json, time, pathlib, urllib.request, urllib.parse

RAW = pathlib.Path(__file__).resolve().parent.parent / "data" / "raw"
RAW.mkdir(parents=True, exist_ok=True)
BASE = "https://comtradeapi.un.org/public/v1/preview/C/A/HS"
YEARS = range(2019, 2025)
INDIA = 699
# Main world/Indian rival exporters; their by-destination flows give export similarity + mirror imports.
EXPORTERS = [699, 218, 608, 320, 188, 170, 340, 591, 528, 56, 484, 842, 214, 704, 156, 251, 276, 404, 116, 360, 764, 384, 120, 604, 418, 586]


def get(name, **params):
    f = RAW / f"{name}.json"
    if f.exists():
        return json.loads(f.read_text())
    url = BASE + "?" + urllib.parse.urlencode(params)
    for attempt in range(6):
        try:
            with urllib.request.urlopen(url, timeout=60) as r:
                d = json.loads(r.read())
        except Exception as e:  # 429 comes back as HTTPError
            print("  retry", name, e)
            time.sleep(5 * (attempt + 1))
            continue
        if "data" not in d:
            print("  retry", name, d)
            time.sleep(5 * (attempt + 1))
            continue
        assert d["count"] < 500, f"{name}: hit 500-row preview cap, results truncated"
        f.write_text(json.dumps(d["data"]))
        print(name, d["count"])
        time.sleep(2)
        return d["data"]
    raise RuntimeError(f"failed: {name}")


for y in YEARS:
    get(f"exp_world_{y}", period=y, cmdCode="080390", flowCode="X", partnerCode=0)
    get(f"imp_world_{y}", period=y, cmdCode="080390", flowCode="M", partnerCode=0)
    for e in EXPORTERS:
        get(f"exp_{e}_{y}", period=y, cmdCode="080390", flowCode="X", reporterCode=e)
for y in (2019, 2024):
    get(f"total_exp_{y}", period=y, cmdCode="TOTAL", flowCode="X", partnerCode=0)
print("done")
