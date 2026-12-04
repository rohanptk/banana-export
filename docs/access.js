// Step 6 market-access evidence, keyed by Comtrade country code.
// Tariffs: WITS / UNCTAD TRAINS applied rates for HS 080390 (latest year available), fetched 2026-12-03.
// TRAINS lists no preferential lines for India, Philippines or Ecuador in these markets, so they pay MFN.
// Tariffs, NTMs and remedies: ITC MacMap lookups (2026-12-04) unless marked TRAINS. A market with any null field cannot lead the plan (see verified() in index.html).
// Rivals compared: Philippines and Ecuador (top-2 by export similarity to India, see Step 2).
// Routes are approximate reefer transit times; confirm with a freight forwarder.
window.ACCESS = {
  368: { // Iraq: no tariff or NTM data in MacMap or TRAINS (checked 2026-12-03); not a WTO member
    // Iraq Ministry of Agriculture banned banana imports (with 14 other crops) on 9 Feb 2026, no end date:
    // freshplaza.com/article/9809105 and shafaq.com "Iraq halts import of over 10 crops" (both 2026-02-09).
    blocked: "Import ban on bananas since 9 Feb 2026 (Iraq Ministry of Agriculture)",
    mfn: "not reported to MacMap/TRAINS", india: "not reported", philippines: "not reported", ecuador: "not reported",
    ntm_count: "not reported to MacMap", ntm_top: ["Phytosanitary certificate from exporting country (standard for fresh fruit)", "Pesticide residue limits: use Oman/GCC MRLs as proxy", "Import permit via Ministry of Agriculture: confirm with importer"],
    remedies: "None recorded (Iraq is not a WTO member)",
    route: "Mundra / JNPT → Umm Qasr (Basra), 40ft reefer, ~8–10 days sea",
  },
  784: { // United Arab Emirates
    // MacMap India→UAE: MFN 0%, no remedies, 115 measures. Rivals: MFN is already 0%, so no rival can pay less.
    mfn: "0% (MacMap 2026)", india: "0% (MFN)", philippines: "0% (MFN)", ecuador: "0% (MFN)",
    ntm_count: "115 (106 on bananas + 9 on all goods; MacMap, NTM year 2020)",
    ntm_top: ["SPS: A820 testing (13) + A210 residue limits (7): lab-tested, MRL-compliant fruit",
              "TBT: A310/B310 labelling (7 + 1) + A330 packaging (4): Arabic labels, approved cartons",
              "Licensing: A140 SPS import authorisation (5) + C400 import monitoring (1) + C100 pre-shipment inspection (1)"],
    remedies: "None (MacMap)",
    route: "Mundra / JNPT → Jebel Ali, 40ft reefer, ~4–6 days sea; re-export hub for GCC",
  },
  364: { // Iran: MacMap, tariff year 2020 (HS 2017), line 08039000; "general" tariff, same for all three. NTMs: no data in MacMap.
    mfn: "26% (MacMap 2020)", india: "26% (general tariff, no preference; MacMap)", philippines: "26% (same; MacMap)", ecuador: "26% (same; MacMap)",
    ntm_count: "Not reported to MacMap (no NTM data for Iran)",
    ntm_top: ["SPS: phytosanitary certificate from India's NPPO (standard for fresh fruit; not MacMap data)",
              "TBT: Persian labelling per importer's contract (no MacMap data; confirm with buyer)",
              "Licensing: importer's registration and order with Iran's trade system (no MacMap data; payment channel is the real hurdle)"],
    remedies: "None (MacMap)",
    route: "Mundra / JNPT → Bandar Abbas, 40ft reefer, ~4–6 days sea (payment channel risk)",
  },
  682: { // Saudi Arabia: MacMap 2026 (HS 2022), line 080390000001; NTM year 2020 (92 product + 15 all goods)
    mfn: "0% (MacMap 2026)", india: "0% (MFN is 0%, no rival can pay less)", philippines: "0% (MFN)", ecuador: "0% (MFN)",
    ntm_count: "107 (92 on bananas + 15 on all goods; MacMap, NTM year 2020)",
    ntm_top: ["SPS: A820 testing (12) + A210 residue limits (5) + A830 certification (7): tested, certified lots",
              "TBT: A310 labelling (6) + A330 packaging (3): Arabic labels, approved cartons",
              "Licensing: A140 SPS import authorisation (4) + C400 import monitoring (1) + G320 bank authorisation (2)"],
    remedies: "None (MacMap)",
    route: "Mundra / JNPT → Dammam (Gulf) or Jeddah (Red Sea), 40ft reefer, ~6–10 days sea",
  },
  512: { // Oman
    // MacMap 2026 (HS 2022 line 080390000001, "other bananas fresh"); overrides TRAINS 2021 = 0%. NTM year 2020.
    mfn: "25% (MacMap 2026)", india: "25% (MFN, no preference)", philippines: "25% (MFN, no preference)", ecuador: "25% (MFN, no preference)",
    ntm_count: "74 (66 on bananas + 8 on all goods; MacMap, NTM year 2020)",
    ntm_top: ["SPS: A820 testing (11) + A210 pesticide residue limits (4): lab-tested, MRL-compliant fruit",
              "TBT: B310/A310 labelling (1 + 5) + A330 packaging (3): Arabic labels, approved cartons",
              "Licensing: A140 SPS import authorization (4) + B140 import authorization (1): permit before each shipment"],
    remedies: "None (MacMap)",
    route: "Mundra / JNPT → Sohar / Muscat, 40ft reefer, ~4–5 days sea",
  },
  860: { // Uzbekistan: MacMap, India → Uzbekistan, line 0803901000, tariff year 2021 (HS 2017). Not a WTO member: "general tariff".
    // MacMap: "No data available" for NTMs, so the three rows below are standard fresh-fruit requirements, not MacMap data.
    mfn: "20%, min $0.20/kg = 28.18% AVE (MacMap 2021)",
    india: "28.18% AVE (MFN-status general tariff); the $0.20/kg floor binds at India's ~$0.42/kg ≈ 48% effective",
    philippines: "56.35% AVE (non-MFN: 40%, min $0.40/kg; MacMap): double India's rate",
    ecuador: "56.35% AVE (non-MFN: 40%, min $0.40/kg; MacMap): double India's rate",
    ntm_count: "Not reported to MacMap (no NTM data for Uzbekistan)",
    ntm_top: ["SPS: phytosanitary certificate from India's NPPO (standard for fresh fruit; not MacMap data)",
              "TBT: labelling and packaging per importer's contract (no MacMap data; confirm with buyer)",
              "Licensing: import contract registration by the Uzbek importer (no MacMap data; confirm with buyer)"],
    remedies: "None (MacMap)",
    route: "JNPT → Bandar Abbas, then reefer truck via Turkmenistan (INSTC), ~15–20 days door to door",
  },
  // MFN below: WITS/UNCTAD TRAINS applied MFN, HS 080390, partner = world, latest year (fetched 2026-12-04).
  // India / rival rates, NTMs and remedies below: MacMap lookups, 2026-12-04.
  12: { // Algeria: MacMap, tariff year 2022 (HS 2022), line 0803901000; NTM year 2023: 30 product-specific + 17 all-goods
    mfn: "30% (MacMap 2022)", india: "30% (general tariff, no preference; MacMap)", philippines: "30% (same; MacMap)", ecuador: "30% (same; MacMap)",
    ntm_count: "47 (30 on bananas + 17 on all goods; MacMap 2023)",
    ntm_top: ["SPS: A82 testing (8) + A21 residue limits (1) + A41 microbiological criteria (5): lab-tested lots",
              "TBT: B31 labelling + B6 product identity + A33 packaging (2): French/Arabic labels, approved cartons",
              "Licensing: B14 import authorisation + C4 import monitoring (2) + G11 advance import deposit (1)"],
    remedies: "None (MacMap)",
    route: "Mundra / JNPT → Suez → Algiers, 40ft reefer, ~18–22 days sea",
  },
  156: { // China: MacMap 2026 (HS 2022), line 0803900000; NTM year 2016 (87 product + 7 all goods).
    mfn: "10% (MacMap 2026)", india: "6.9% (preferential; MacMap): 0.1 pt below Ecuador, 6.9 pts above the Philippines", philippines: "0% (ASEAN–China FTA; MacMap): 10 pts below MFN", ecuador: "7% (China–Ecuador FTA; MacMap)",
    ntm_count: "94 (87 on bananas + 7 on all goods; MacMap / UNCTAD, NTM year 2016)",
    ntm_top: ["SPS: A860 quarantine (5) + A840 inspection (5) + A120 approved-origin list (1): India must be on China's approved list",
              "TBT: B310 labelling (9) + B830 certification (7): Chinese labels, certified lots",
              "Licensing: A140 SPS import authorisation (5) + E100 non-automatic import licence (4)"],
    remedies: "None (MacMap)",
    route: "Mundra / JNPT → Singapore → Shanghai, 40ft reefer, ~18–22 days sea",
  },
  392: { // Japan: MacMap 2026 (HS 2022), line 080390100A = fresh bananas imported 1 Apr–30 Sep; NTMs UNCTAD 2016.
    mfn: "20% Apr–Sep line (MacMap 2026)", india: "10% (India–Japan CEPA preference; MacMap): half of MFN", philippines: "0–10% (trade-agreement preference; MacMap)", ecuador: "10% (preference; MacMap)",
    ntm_count: "13 (MacMap / UNCTAD, NTM year 2016)",
    ntm_top: ["SPS: A210 residue limits (1) + A860 quarantine (1) + A420 hygiene (2): MRL-compliant, quarantine-cleared fruit",
              "TBT: B310 labelling (3) + A310 labelling (2): Japanese labels",
              "Entry formalities: C300 specified port of entry (1); no import licence recorded"],
    remedies: "None (MacMap)",
    route: "Mundra / JNPT → Singapore → Tokyo / Yokohama, 40ft reefer, ~20–25 days sea; strict quarantine on arrival",
  },
  524: { // Nepal: MacMap tariffs 2026 (HS 2022), line 08039000; NTMs = UNCTAD 2012 data, all-goods measures only (line 08030000)
    mfn: "10% (MacMap 2026)", india: "9% (SAFTA preference; MacMap): 1 pt below rivals", philippines: "10% (MFN; MacMap)", ecuador: "10% (MFN; MacMap)",
    ntm_count: "7, all general import rules (MacMap / UNCTAD, NTM year 2012)",
    ntm_top: ["SPS: none recorded for bananas in MacMap; standard phytosanitary certificate at the border",
              "TBT: B800 conformity assessment (1) + B140 TBT import authorisation (1)",
              "Licensing / finance: G390 foreign-exchange allocation (4) + G400 payment terms (1)"],
    remedies: "None (MacMap)",
    route: "Jalgaon → Raxaul / Birgunj land border → Kathmandu, reefer truck, ~3–5 days road",
  },
  804: { // Ukraine: MacMap 2025 (HS 2022), line 0803901000. NTMs: no data in MacMap.
    mfn: "0% (MacMap 2025)", india: "0% (MFN is 0%, no rival can pay less)", philippines: "0% (MFN)", ecuador: "0% (MFN)",
    ntm_count: "Not reported to MacMap (no NTM data for Ukraine)",
    ntm_top: ["SPS: phytosanitary certificate from India's NPPO (standard for fresh fruit; not MacMap data)",
              "TBT: Ukrainian-language labelling per importer's contract (no MacMap data; confirm with buyer)",
              "Licensing: none recorded in MacMap; customs declaration by importer"],
    remedies: "None (MacMap)",
    route: "Mundra / JNPT → Suez → Bosphorus → Odesa, 40ft reefer, ~22–25 days sea; war-risk insurance",
  },
  842: { // USA: MacMap 2026 (HS 2022), line 08039000; NTM year 2018 (52 product + 7 all goods)
    mfn: "0% (MacMap 2026)", india: "0% (MFN is 0%, no rival can pay less)", philippines: "0% (MFN)", ecuador: "0% (MFN)",
    ntm_count: "59 (52 on bananas + 7 on all goods; MacMap, NTM year 2018)",
    ntm_top: ["SPS: A530 fumigation (4) + A510 cold/heat treatment (2) + A520 irradiation (1) + A220 restricted substances (10)",
              "TBT: B310 labelling (4) + B330 packaging (2)",
              "Licensing: A140 SPS import permit (3) + A150 importer authorisation (1); A120 geographic eligibility (2)"],
    remedies: "None (MacMap)",
    route: "Mundra / JNPT → Suez → New York / New Jersey, 40ft reefer, ~30–35 days sea; needs controlled-atmosphere reefers",
  },
};
// EU members apply one common tariff (TRAINS 918: MFN 16% ad valorem equivalent of EUR 114/t). Ecuador pays less under the EU–Andean FTA.
window.ACCESS[251] = { // France: MacMap 2026 (HS 2022), India → France, line 0803901100; NTM year 2026
  mfn: "€114/t = 13.56% AVE (MacMap 2026)", india: "13.56% (MFN, no preference)", philippines: "13.56% (MFN, no preference; MacMap)", ecuador: "8.92% (€75/t preferential, EU trade agreement; MacMap): 4.6 pts below India",
  ntm_count: "35 (MacMap 2026)",
  ntm_top: ["SPS: A210 pesticide residue limits (2) + A840 inspection (1): MRL-compliant, inspected fruit",
            "TBT: B310 labelling (7) + B700 quality standard (1): EU marketing-standard labels",
            "Licensing: A140/A150 SPS authorisation (2 + 2) + E100 non-automatic licence (1)"],
  remedies: "None (MacMap)",
  route: "Mundra / JNPT → Suez → Le Havre, 40ft reefer, ~22–26 days sea",
};
// Germany: MacMap India → Germany 2026 is identical to France (13.56%, same 35 EU measures, no remedies)
window.ACCESS[276] = { ...window.ACCESS[251], route: "Mundra / JNPT → Suez → Hamburg, 40ft reefer, ~25–28 days sea" };
