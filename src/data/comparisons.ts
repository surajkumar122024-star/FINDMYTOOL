// Curated head-to-head comparisons. Kept deliberately small: only pairs of tools that really compete
// and that people commonly weigh against each other. Do not mass-generate pairs; thin, near-duplicate
// pages can hurt the whole site in search and in AdSense review.
// The "key" sentence and the choose-lists are written by hand from the facts in tools.json,
// toolDetails.ts and pricing.ts. Update them when prices change.
export type Comparison = {
  a: string; // tool slug
  b: string; // tool slug
  key: string; // one-sentence key difference
  chooseA: string[];
  chooseB: string[];
};

export const comparisons: Comparison[] = [
  {
    a: "chatgpt", b: "claude",
    key: "Both are general-purpose AI chat assistants with a free plan and several paid tiers. The practical differences are the price ladder and what each is commonly used for.",
    chooseA: ["You want the lowest paid step: ChatGPT lists a Go plan at $8/month, while Claude Pro is $20/month.", "You want an assistant with many guides and integrations built around it."],
    chooseB: ["You often work with long documents, reports or larger codebases.", "You mainly want writing and editing help. Its first paid plan, Pro, is $20/month."],
  },
  {
    a: "chatgpt", b: "google-gemini",
    key: "Both have a free plan and several paid tiers. Gemini's paid plans start lower and it works with Google apps, while ChatGPT is a standalone assistant.",
    chooseA: ["You want an assistant that is not tied to a Google account.", "You want to compare its tiers: Go $8/month, Plus $20/month, Pro from $100/month."],
    chooseB: ["You already use Google apps such as Gmail and Docs.", "You want a cheaper paid step: Google AI Plus is $4.99/month and AI Pro is $19.99/month."],
  },
  {
    a: "claude", b: "google-gemini",
    key: "Both have a free plan. Claude Pro is $20/month, while Google AI Pro is $19.99/month and a cheaper AI Plus tier costs $4.99/month.",
    chooseA: ["Long documents and larger codebases are a main use for you.", "You want an assistant that is independent of Google's apps."],
    chooseB: ["You work inside Google apps and want Gemini there.", "You want a cheaper paid option: AI Plus is $4.99/month."],
  },
  {
    a: "cursor", b: "github-copilot",
    key: "Cursor is a code editor with AI built in, while GitHub Copilot is an AI assistant that works inside editors such as Visual Studio Code.",
    chooseA: ["You want an AI-first editor that can edit across several files from a chat prompt.", "You can check its current plans, since paid individual plans start from $16/month and the names have changed recently."],
    chooseB: ["You want to keep your current editor and add AI to it.", "You want a low entry price: Pro is $10/month and a Free plan exists."],
  },
  {
    a: "canva", b: "figma",
    key: "Canva is a template-driven design tool for non-designers. Figma is a collaborative interface design tool for UI, prototypes and design systems.",
    chooseA: ["You make social posts, presentations or posters from templates.", "You want drag-and-drop editing and a Free plan."],
    chooseB: ["You design app or website interfaces and prototypes.", "Several people need to edit the same file at once."],
  },
  {
    a: "capcut", b: "davinci-resolve",
    key: "CapCut is a template-based editor for short social videos. DaVinci Resolve combines editing, colour grading, effects and audio, and it has a free version.",
    chooseA: ["You make short social videos quickly with templates and captions.", "You want a gentle learning curve. Pro is $19.99/month if you need paid features."],
    chooseB: ["You want colour grading and detailed editing in one program.", "You prefer a one-time purchase for the paid version: Studio is $295."],
  },
  {
    a: "semrush", b: "ahrefs",
    key: "Both are paid SEO suites. Ahrefs plans listed here start at $29/month, while Semrush's SEO Toolkit starts at $139.95/month.",
    chooseA: ["You want one suite that covers SEO and wider marketing tasks.", "You want a very limited free account to try it."],
    chooseB: ["Backlink analysis is a main need.", "You want a lower entry price ($29/month Starter) and the separate free Webmaster Tools for your own site."],
  },
  {
    a: "notion", b: "trello",
    key: "Notion combines notes, documents, databases and wikis. Trello organizes work as cards on boards.",
    chooseA: ["You want notes, docs and a wiki in one workspace.", "You are happy to spend time setting it up. Plus is $10 per member/month."],
    chooseB: ["You want a simple card-and-column board.", "You want a low paid price: Standard is $5 per user/month billed annually."],
  },
];

export const pairSlug = (c: Comparison) => `${c.a}-vs-${c.b}`;
export const getComparison = (slug: string) => comparisons.find((c) => pairSlug(c) === slug);
export const comparisonsFor = (toolSlug: string) => comparisons.filter((c) => c.a === toolSlug || c.b === toolSlug);
