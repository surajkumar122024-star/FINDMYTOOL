// Plans and prices shown on tool pages and the pricing comparison.
// Rules: only add a tool here after checking its official pricing page. Prices are in US dollars,
// change often and differ by country and billing period, so every page shows the "as of" date.
// Update PRICING_AS_OF whenever you re-check these numbers.
export const PRICING_AS_OF = "December 2026";

export type Plan = { name: string; price: string; note?: string };
export type PricingInfo = {
  /** Short text for comparison tables, e.g. "Free" or "$10/month". */
  from: string;
  plans: Plan[];
  note?: string;
};

export const pricing: Record<string, PricingInfo> = {
  midjourney: {
    from: "$10/month",
    plans: [
      { name: "Basic", price: "$10/month" },
      { name: "Standard", price: "$30/month" },
      { name: "Pro", price: "$60/month" },
      { name: "Mega", price: "$120/month" },
    ],
    note: "No free trial on the website or Discord.",
  },
  ahrefs: {
    from: "$29/month",
    plans: [
      { name: "Starter", price: "$29/month" },
      { name: "Lite", price: "$129/month" },
      { name: "Standard", price: "$249/month" },
    ],
    note: "Higher plans exist. Ahrefs Webmaster Tools is a separate free product for verified site owners.",
  },
  jasper: {
    from: "$59/month",
    plans: [{ name: "Pro", price: "$59/month billed annually, or $69/month billed monthly" }],
    note: "Short free trial instead of a free plan. Business pricing is quoted separately.",
  },
  "davinci-resolve": {
    from: "Free",
    plans: [
      { name: "Free version", price: "Free" },
      { name: "Studio", price: "$295 one-time purchase" },
    ],
  },
  perplexity: {
    from: "Free",
    plans: [
      { name: "Free", price: "Free" },
      { name: "Pro", price: "$20/month" },
      { name: "Max", price: "$200/month" },
    ],
  },
  claude: {
    from: "Free",
    plans: [
      { name: "Free", price: "Free" },
      { name: "Pro", price: "$20/month" },
      { name: "Max", price: "From $100/month" },
    ],
  },
  figma: {
    from: "Free",
    plans: [
      { name: "Starter", price: "Free" },
      { name: "Professional (Full seat)", price: "$16/month per seat billed annually, or $20/month billed monthly" },
      { name: "Organization (Full seat)", price: "$55/month per seat, billed annually" },
    ],
    note: "Prices are per seat. Dev and Collab seats cost less, and Enterprise costs more.",
  },
  "github-copilot": {
    from: "Free",
    plans: [
      { name: "Free", price: "Free, with limited usage" },
      { name: "Pro", price: "$10/month or $100/year" },
      { name: "Pro+", price: "$39/month or $390/year" },
      { name: "Max", price: "$100/month" },
      { name: "Business", price: "$19 per user/month" },
    ],
    note: "GitHub lists Copilot as free for verified students.",
  },
  cursor: {
    from: "Free",
    plans: [
      { name: "Hobby", price: "Free, with limited usage" },
      { name: "Paid individual plans", price: "From $16/month" },
    ],
    note: "Cursor has changed its plan names and prices recently (older plans were Pro $20, Pro+ $60 and Ultra $200 per month). Check the official pricing page.",
  },
  "v0-by-vercel": {
    from: "Free",
    plans: [
      { name: "Free", price: "Free, limited daily messages" },
      { name: "Plus", price: "$30 per user/month" },
      { name: "Business", price: "$100 per user/month" },
    ],
    note: "The older Premium plan ($20/month) is being phased out for new users. Enterprise pricing is custom.",
  },
  photopea: {
    from: "Free",
    plans: [
      { name: "Free", price: "Free, with ads" },
      { name: "Premium", price: "$5/month (removes ads)" },
    ],
  },
  chatgpt: {
    from: "Free",
    plans: [
      { name: "Free", price: "Free, with limited usage" },
      { name: "Go", price: "$8/month (US price, may include ads)" },
      { name: "Plus", price: "$20/month" },
      { name: "Pro", price: "From $100/month" },
    ],
    note: "Business and Enterprise plans are priced separately. Go pricing differs in some countries.",
  },
  "google-gemini": {
    from: "Free",
    plans: [
      { name: "Free", price: "Free with a Google Account" },
      { name: "Google AI Plus", price: "$4.99/month" },
      { name: "Google AI Pro", price: "$19.99/month" },
      { name: "Google AI Ultra", price: "From $99.99/month" },
    ],
    note: "US prices. Gemini is also sold inside Google Workspace business plans.",
  },
  canva: {
    from: "Free",
    plans: [
      { name: "Free", price: "Free" },
      { name: "Pro and Business", price: "See Canva's pricing page. Prices vary by country and billing period." },
    ],
  },
  notion: {
    from: "Free",
    plans: [
      { name: "Free", price: "Free" },
      { name: "Plus", price: "$10 per member/month" },
      { name: "Business", price: "$20 per member/month" },
      { name: "Enterprise", price: "Custom pricing" },
    ],
    note: "Notion says yearly billing costs less than monthly billing.",
  },
  grammarly: {
    from: "Free",
    plans: [
      { name: "Free", price: "Free" },
      { name: "Pro", price: "$12 per member/month billed annually, or $30/month billed monthly" },
      { name: "Enterprise", price: "Contact sales" },
    ],
  },
  semrush: {
    from: "Free",
    plans: [
      { name: "Free account", price: "Free, with very limited usage" },
      { name: "Pro", price: "$139.95/month" },
      { name: "Guru", price: "$249.95/month" },
      { name: "Business", price: "$499.95/month" },
    ],
    note: "These are monthly-billing prices for the SEO Toolkit. Annual billing is cheaper. Semrush also sells newer Semrush One bundles that start higher.",
  },
  mailchimp: {
    from: "Free",
    plans: [
      { name: "Free", price: "Free, for up to 250 contacts with sending limits" },
      { name: "Essentials", price: "From $13/month" },
      { name: "Standard", price: "From $20/month" },
      { name: "Premium", price: "From $350/month" },
    ],
    note: "Prices rise as your contact list grows. Essentials and Standard offer a free trial.",
  },
  hubspot: {
    from: "Free",
    plans: [
      { name: "Free", price: "Free for up to 2 users" },
      { name: "Starter", price: "From $7 per seat/month" },
      { name: "Professional", price: "From $1,300/month" },
      { name: "Enterprise", price: "From $4,700/month" },
    ],
    note: "Prices depend on the HubSpot product (Marketing, Sales, Service and others) and on seats or contacts. Check the official pricing page for your setup.",
  },
  trello: {
    from: "Free",
    plans: [
      { name: "Free", price: "Free, for up to 10 collaborators per Workspace" },
      { name: "Standard", price: "$5 per user/month billed annually ($6 billed monthly)" },
      { name: "Premium", price: "$10 per user/month billed annually ($12.50 billed monthly)" },
      { name: "Enterprise", price: "$17.50 per user/month billed annually" },
    ],
  },
  todoist: {
    from: "Free",
    plans: [
      { name: "Beginner", price: "Free" },
      { name: "Pro", price: "$7/month, or $60/year" },
      { name: "Business", price: "$10 per user/month, or $8 per user/month billed yearly" },
    ],
  },
  audacity: { from: "Free", plans: [{ name: "Free", price: "Free" }] },
  "obs-studio": { from: "Free", plans: [{ name: "Free", price: "Free" }] },
  "visual-studio-code": { from: "Free", plans: [{ name: "Free", price: "Free" }] },
  "google-search-console": { from: "Free", plans: [{ name: "Free", price: "Free" }] },
};
