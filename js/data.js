/* MANYHANDS — mock data for the Invest catalogue. Campaign data now lives
   in Supabase (see js/campaigns-api.js) — the old hardcoded CAMPAIGNS
   array was seeded there via supabase/seed.sql and removed from here. */

const OPPORTUNITIES = [
  {
    slug: "manchester-united",
    flagship: true,
    title: "The people's acquisition of Manchester United",
    sponsor: "MANYHANDS Collective Acquisition Initiative",
    category: "Acquisition", instrument: "HoldCo ordinary units (proposed)",
    target: 7000000000, min: 100,
    status: "Vision — Phase 1 feasibility",
    summary: "An illustrative proposal to pool global capital toward a fully-owned, supporter-governed Manchester United. No agreement, valuation, or offer exists yet.",
  },
  {
    slug: "riverside-logistics-nairobi",
    flagship: false,
    title: "Nairobi Riverside Logistics Park",
    sponsor: "Riverside Industrial Partners (illustrative)",
    category: "Property", instrument: "SPV preference units",
    target: 2400000, min: 250,
    status: "Illustrative — not yet offered",
    summary: "A proposed warehousing and last-mile logistics park serving Nairobi's eastern industrial corridor.",
  },
  {
    slug: "pamoja-foods-network",
    flagship: false,
    title: "Pamoja Foods distribution network",
    sponsor: "Pamoja Foods Ltd (illustrative)",
    category: "Business", instrument: "SPV convertible notes",
    target: 1800000, min: 500,
    status: "Illustrative — not yet offered",
    summary: "A cold-chain distribution expansion for smallholder farmers selling into Nairobi and Mombasa markets.",
  },
  {
    slug: "lagos-diaspora-housing",
    flagship: false,
    title: "Lagos diaspora housing fund",
    sponsor: "Diaspora Homes Collective (illustrative)",
    category: "Property", instrument: "SPV equity units",
    target: 4500000, min: 250,
    status: "Illustrative — not yet offered",
    summary: "A proposed fund helping diaspora Nigerians co-invest in vetted residential developments at home.",
  },
];

function fmtMoney(n, opts) {
  opts = opts || {};
  if (opts.compact && n >= 1000000000) return "$" + (n / 1000000000).toFixed(n % 1000000000 === 0 ? 0 : 1) + "B";
  if (opts.compact && n >= 1000000) return "$" + (n / 1000000).toFixed(n % 1000000 === 0 ? 0 : 1) + "M";
  if (opts.compact && n >= 1000) return "$" + (n / 1000).toFixed(n % 1000 === 0 ? 0 : 1) + "K";
  return "$" + Math.round(n).toLocaleString("en-US");
}

function pct(raised, goal) {
  return Math.min(100, Math.round((raised / goal) * 100));
}
