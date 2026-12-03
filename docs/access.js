// Step 6 market-access evidence, keyed by Comtrade country code.
// Tariffs: WITS / UNCTAD TRAINS applied rates for HS 080390 (latest year available), fetched 2026-12-03.
// TRAINS lists no preferential lines for India, Philippines or Ecuador in these markets, so they pay MFN.
// Iraq: not in TRAINS. Uzbekistan: rate not available. NTMs from MacMap and remedies from WTO I-TIP are still to fill. null = page shows "pending".
// Rivals compared: Philippines and Ecuador (top-2 by export similarity to India, see Step 2).
// Routes are approximate reefer transit times; confirm with a freight forwarder.
window.ACCESS = {
  368: { // Iraq
    mfn: null, india: null, philippines: null, ecuador: null,
    ntm_count: null, ntm_top: [null, null, null], remedies: null,
    route: "Mundra / JNPT → Umm Qasr (Basra), 40ft reefer, ~8–10 days sea",
  },
  784: { // United Arab Emirates
    mfn: "0% (TRAINS 2021)", india: "0% (pays MFN, no preference)", philippines: "0% (pays MFN, no preference)", ecuador: "0% (pays MFN, no preference)",
    ntm_count: null, ntm_top: [null, null, null], remedies: null,
    route: "Mundra / JNPT → Jebel Ali, 40ft reefer, ~4–6 days sea; re-export hub for GCC",
  },
  364: { // Iran
    mfn: "26% (TRAINS 2020)", india: "26% (pays MFN, no preference)", philippines: "26% (pays MFN, no preference)", ecuador: "26% (pays MFN, no preference)",
    ntm_count: null, ntm_top: [null, null, null], remedies: null,
    route: "Mundra / JNPT → Bandar Abbas, 40ft reefer, ~4–6 days sea (payment channel risk)",
  },
  682: { // Saudi Arabia
    mfn: "0% (TRAINS 2020)", india: "0% (pays MFN, no preference)", philippines: "0% (pays MFN, no preference)", ecuador: "0% (pays MFN, no preference)",
    ntm_count: null, ntm_top: [null, null, null], remedies: null,
    route: "Mundra / JNPT → Dammam (Gulf) or Jeddah (Red Sea), 40ft reefer, ~6–10 days sea",
  },
  512: { // Oman
    mfn: "0% (TRAINS 2021)", india: "0% (pays MFN, no preference)", philippines: "0% (pays MFN, no preference)", ecuador: "0% (pays MFN, no preference)",
    ntm_count: null, ntm_top: [null, null, null], remedies: null,
    route: "Mundra / JNPT → Sohar / Muscat, 40ft reefer, ~4–5 days sea",
  },
  860: { // Uzbekistan
    mfn: null, india: null, philippines: null, ecuador: null,
    ntm_count: null, ntm_top: [null, null, null], remedies: null,
    route: "JNPT → Bandar Abbas, then reefer truck via Turkmenistan (INSTC), ~15–20 days door to door",
  },
};
