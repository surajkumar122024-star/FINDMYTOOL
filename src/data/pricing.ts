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
  audacity: { from: "Free", plans: [{ name: "Free", price: "Free" }] },
  "obs-studio": { from: "Free", plans: [{ name: "Free", price: "Free" }] },
  "visual-studio-code": { from: "Free", plans: [{ name: "Free", price: "Free" }] },
  "google-search-console": { from: "Free", plans: [{ name: "Free", price: "Free" }] },
};
