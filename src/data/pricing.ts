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
    from: "From $139.95/month (very limited free account)",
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
  loom: {
    from: "Free",
    plans: [
      { name: "Starter", price: "Free, with 25 videos and a 5-minute limit per video" },
      { name: "Business", price: "$18 per user/month (cheaper on annual billing)" },
      { name: "Business + AI", price: "$24 per user/month" },
      { name: "Enterprise", price: "Custom pricing" },
    ],
  },
  linear: {
    from: "Free",
    plans: [
      { name: "Free", price: "Free, with 2 teams and 250 issues" },
      { name: "Basic", price: "$10 per user/month, billed yearly" },
      { name: "Business", price: "$16 per user/month, billed yearly" },
      { name: "Enterprise", price: "Custom pricing, annual billing" },
    ],
  },
  replit: {
    from: "Free",
    plans: [
      { name: "Starter", price: "Free, with limited usage" },
      { name: "Core", price: "$20/month" },
      { name: "Pro", price: "$100/month for up to 15 builders" },
      { name: "Enterprise", price: "Custom pricing" },
    ],
    note: "Paid plans include monthly AI credits. Extra usage is billed pay-as-you-go. Annual billing is cheaper.",
  },
  descript: {
    from: "Free",
    plans: [
      { name: "Free", price: "Free, with 1 media hour a month" },
      { name: "Hobbyist", price: "$16 per person/month billed annually ($24 billed monthly)" },
      { name: "Creator", price: "$24 per person/month billed annually ($35 billed monthly)" },
      { name: "Business", price: "$50 per person/month billed annually ($65 billed monthly)" },
    ],
    note: "Enterprise pricing is quoted by sales.",
  },
  elevenlabs: {
    from: "Free",
    plans: [
      { name: "Free", price: "Free, 10,000 credits a month, no commercial license" },
      { name: "Starter", price: "$6/month" },
      { name: "Creator", price: "$22/month" },
      { name: "Pro", price: "$99/month" },
      { name: "Scale", price: "$299/month" },
      { name: "Business", price: "$990/month" },
    ],
    note: "Prices are for monthly billing. Annual billing gives two months free. First-month offers change often. Enterprise is custom.",
  },
  buffer: {
    from: "Free",
    plans: [
      { name: "Free", price: "Free, up to 3 channels and 10 scheduled posts per channel" },
      { name: "Essentials", price: "From $6 per channel/month ($5 billed yearly)" },
      { name: "Team", price: "From $12 per channel/month ($10 billed yearly)" },
    ],
    note: "Paid plans are priced per connected channel, and the per-channel rate drops as you add channels. Paid plans offer a 14-day free trial.",
  },
  capcut: {
    from: "Free",
    plans: [
      { name: "Free", price: "Free" },
      { name: "Pro", price: "$19.99/month or $179.99/year" },
      { name: "Ultra", price: "$79/month" },
      { name: "Team", price: "$12.49 per seat/month" },
    ],
    note: "US web prices. CapCut says prices vary by region, device and promotions, and app store prices can differ.",
  },
  deepl: {
    from: "Free",
    plans: [
      { name: "Free", price: "Free, 50,000 characters a month" },
      { name: "Individual", price: "$8.74/month billed annually" },
      { name: "Team", price: "$28.74 per user/month billed annually" },
      { name: "Business", price: "$57.49 per user/month billed annually" },
      { name: "Enterprise", price: "Custom pricing" },
    ],
    note: "US prices. Prices differ by region (euros in Europe). Paid plans offer a 30-day free trial.",
  },
  quillbot: {
    from: "Free",
    plans: [
      { name: "Free", price: "Free, paraphrases up to 125 words at a time" },
      { name: "Premium", price: "$19.95/month, $39.95 every 3 months, or $99.95/year" },
    ],
    note: "QuillBot may show lower prices outside the US.",
  },
  ubersuggest: {
    from: "Free",
    plans: [
      { name: "Free", price: "Free, with limited searches" },
      { name: "Individual", price: "$29/month ($16/month billed yearly)" },
      { name: "Business", price: "$49/month" },
      { name: "Enterprise / Agency", price: "$99/month" },
      { name: "Lifetime plans", price: "One-time $290, $490 or $990 depending on the tier" },
    ],
    note: "Monthly plans offer a one-time 7-day free trial. Lifetime purchases are final and non-refundable.",
  },
  tinypng: {
    from: "Free",
    plans: [
      { name: "Web Free", price: "Free, 20 images per session, up to 5 MB each" },
      { name: "Web Pro", price: "$39/year, files up to 75 MB" },
      { name: "Web Ultra", price: "$149/year, files up to 150 MB and unlimited conversions" },
    ],
    note: "Prices are per user license. A separate pay-per-use developer API is also available.",
  },
  "remove-bg": {
    from: "Free",
    plans: [
      { name: "Free", price: "Free low-resolution previews (up to 0.25 megapixels)" },
      { name: "Subscription", price: "Monthly credits for full-resolution images (up to 50 megapixels) and commercial use" },
      { name: "Pay-as-you-go", price: "Credits you buy once, valid for up to 2 years" },
    ],
    note: "One credit is used per full-resolution image. See remove.bg's pricing page for the current price per credit.",
  },
  smallpdf: {
    from: "Free",
    plans: [
      { name: "Free", price: "Free, with limited tasks and downloads" },
      { name: "Pro", price: "$15/month, or $120/year" },
      { name: "Team", price: "$12 per seat/month, or $96 per seat/year (2 to 19 seats)" },
      { name: "Business", price: "Custom pricing (20+ seats)" },
    ],
    note: "Paid plans offer a 7-day free trial.",
  },
  ilovepdf: {
    from: "Free",
    plans: [
      { name: "Free", price: "Free, with limited document processing" },
      { name: "Premium", price: "$60/year ($5/month billed annually), or $9/month billed monthly" },
      { name: "Business", price: "Custom pricing" },
    ],
    note: "iLovePDF offers a free year of Premium to students and teachers through its education program. Mobile app prices differ.",
  },
  pdf2go: {
    from: "Free",
    plans: [
      { name: "Free", price: "Free, with limited file processing" },
      { name: "Starter", price: "Paid monthly or yearly. See PDF2Go's pricing page for the current price in your currency." },
    ],
    note: "PDF2Go says yearly billing gives two months free. Paid plans remove ads and raise file size limits.",
  },
  audacity: { from: "Free", plans: [{ name: "Free", price: "Free" }] },
  "obs-studio": { from: "Free", plans: [{ name: "Free", price: "Free" }] },
  "visual-studio-code": { from: "Free", plans: [{ name: "Free", price: "Free" }] },
  "google-search-console": { from: "Free", plans: [{ name: "Free", price: "Free" }] },
};
