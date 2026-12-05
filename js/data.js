/* MANYHANDS — prototype mock data. All figures are illustrative/simulated. */

const CAMPAIGNS = [
  {
    slug: "amara-surgery",
    title: "Help Amara get the surgery she needs",
    category: "medical", categoryLabel: "Medical",
    location: "Nairobi, Kenya",
    icon: "🩺",
    goal: 18000, raised: 13420, donors: 284,
    organizer: "Faith Njeri", relation: "Family friend",
    summary: "Amara is 9 and needs a second heart surgery that her family can't cover alone.",
    story: "Amara was born with a heart condition that her family has fought since day one. After a successful first surgery two years ago, doctors at Kenyatta National Hospital say a second procedure is needed before she turns 10 — and the window is closing. Her parents have used their savings and sold what they could. This fund covers the surgery, post-op care, and the months of recovery that follow. Every contribution, large or small, gets her closer to the operating table.",
  },
  {
    slug: "mathare-floods",
    title: "Rebuild after the Mathare floods",
    category: "emergency", categoryLabel: "Emergency",
    location: "Nairobi, Kenya",
    icon: "🌧️",
    goal: 40000, raised: 31800, donors: 612,
    organizer: "Mathare Relief Collective", relation: "Community organizer",
    summary: "Flash floods displaced 40+ families last week. This fund covers emergency shelter, food, and rebuilding materials.",
    story: "Heavy rains overflowed the river running through Mathare Valley, sweeping through homes built close to the bank. Over 40 families lost roofs, bedding, and in some cases everything they owned. Local organizers are coordinating temporary shelter and are now raising funds to help families rebuild with flood-resistant materials before the next rains arrive. Funds are released directly to verified households through the organizing collective.",
  },
  {
    slug: "firstgen-university",
    title: "Send 12 first-gen students to university",
    category: "education", categoryLabel: "Education",
    location: "Kisumu, Kenya",
    icon: "🎓",
    goal: 24000, raised: 9150, donors: 158,
    organizer: "Lake Scholars Program", relation: "Nonprofit organizer",
    summary: "Covering first-year tuition and books for 12 students who are the first in their families to attend university.",
    story: "Every one of these 12 students earned a university place on merit. None of their families can cover first-year tuition on their own. The Lake Scholars Program has run for four years, matching donor support directly to tuition invoices and publishing a report at the end of every term so supporters can see exactly where the money went.",
  },
  {
    slug: "grandma-wanjiru",
    title: "Celebrate the life of Grandma Wanjiru",
    category: "memorial", categoryLabel: "Memorial",
    location: "London, UK · for family in Nyeri, Kenya",
    icon: "🕊️",
    goal: 8000, raised: 7640, donors: 211,
    organizer: "The Wanjiru Family", relation: "Grandchild",
    summary: "Honoring our grandmother with a funeral at home in Nyeri, and a scholarship in her name.",
    story: "Grandma Wanjiru raised five children and put all of them through school on a teacher's salary. She passed peacefully last month, and her grandchildren — now scattered across three continents — are pooling resources to bring her home to Nyeri for burial and to start a small scholarship fund for girls in her village, as she always said she wanted to.",
  },
  {
    slug: "mathare-kitchen",
    title: "A community kitchen for Mathare Valley",
    category: "community", categoryLabel: "Community",
    location: "Nairobi, Kenya",
    icon: "🍲",
    goal: 15000, raised: 12990, donors: 340,
    organizer: "Mathare Community Kitchen", relation: "Community organizer",
    summary: "Building a permanent kitchen that serves 300 hot meals a day to families and elders.",
    story: "For three years, volunteers have cooked meals over open fires in a borrowed yard. This fund covers a proper kitchen structure, cookware, and a water connection — turning a daily improvisation into something that can run for the next decade, rain or not.",
  },
  {
    slug: "street-dogs-mombasa",
    title: "Shelter and vaccinate 200 street dogs",
    category: "animals", categoryLabel: "Animals",
    location: "Mombasa, Kenya",
    icon: "🐾",
    goal: 10000, raised: 4210, donors: 97,
    organizer: "Coast Animal Rescue", relation: "Registered shelter",
    summary: "A rabies vaccination and shelter drive for Mombasa's street dog population.",
    story: "Coast Animal Rescue runs the only shelter on this stretch of coastline. This drive funds vaccines, basic shelter repairs, and a spay-and-neuter clinic that keeps both the dog population and the disease risk to the community under control.",
  },
  {
    slug: "eldoret-youth-fc",
    title: "Send the Eldoret Youth FC to Nationals",
    category: "sports", categoryLabel: "Sports",
    location: "Eldoret, Kenya",
    icon: "⚽",
    goal: 6000, raised: 5800, donors: 164,
    organizer: "Coach Peter Kiptoo", relation: "Team coach",
    summary: "Covering travel, kit, and accommodation for 18 players heading to the national youth finals.",
    story: "This under-16 team went undefeated in the Rift Valley region and qualified for Nationals for the first time in the club's history. None of the families can cover the bus fare and accommodation for a week away. Every shilling raised goes straight to travel and lodging — the club publishes receipts after the trip.",
  },
  {
    slug: "afrofuturist-film",
    title: "Fund an Afrofuturist short film",
    category: "creative", categoryLabel: "Creative projects",
    location: "Lagos, Nigeria",
    icon: "🎬",
    goal: 20000, raised: 6700, donors: 89,
    organizer: "Tega Oyibo", relation: "Filmmaker",
    summary: "A 20-minute short exploring a Lagos 100 years from now, shot entirely with a local crew.",
    story: "This is a fully independent production with an all-Nigerian cast and crew. Funds cover production days, a composer, and festival submission fees. Backers at every tier get early access to the finished film before it goes to festivals.",
  },
  {
    slug: "turkana-solar-grid",
    title: "A solar micro-grid for 40 homes in Turkana",
    category: "business", categoryLabel: "Business support",
    location: "Turkana, Kenya",
    icon: "☀️",
    goal: 35000, raised: 21500, donors: 203,
    organizer: "Turkana Energy Cooperative", relation: "Community cooperative",
    summary: "A donation-funded solar micro-grid bringing reliable power to 40 off-grid households.",
    story: "This is a donation campaign, not an investment — no financial return attaches to a contribution. The cooperative will own and maintain the grid once built, with a transparent fee structure to cover long-term maintenance. Early funding covers panels, batteries, and the first wiring phase.",
  },
];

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
