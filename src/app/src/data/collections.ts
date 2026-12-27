export type Collection = {
  slug: string;
  title: string;
  icon: string;
  blurb: string;
  intro: string;
  tools: string[]; // slugs from tools.json
};

export const collections: Collection[] = [
  {
    slug: "students",
    title: "Best Tools for Students",
    icon: "🎓",
    blurb: "Writing help, research, notes and design for coursework.",
    intro:
      "Students usually need three things: a way to research quickly, a place to keep notes organized and help polishing written work. These tools cover that, and most have a free plan. Remember to follow your school's rules on AI and paraphrasing tools.",
    tools: ["perplexity", "notion", "grammarly", "quillbot", "deepl", "canva"],
  },
  {
    slug: "developers",
    title: "Best Tools for Developers",
    icon: "💻",
    blurb: "Editors, AI coding help and project tracking.",
    intro:
      "Developers tend to combine an editor, an AI helper and a place to track work. Start with a good editor, add AI suggestions only where they save time, and always review generated code before shipping it.",
    tools: ["cursor", "github-copilot", "visual-studio-code", "replit", "v0-by-vercel", "linear"],
  },
  {
    slug: "marketers",
    title: "Best Tools for Marketers and SEO",
    icon: "📣",
    blurb: "Search data, scheduling and email in one workflow.",
    intro:
      "Marketing work splits into finding what people search for, publishing consistently and staying in touch with your audience. These tools cover search data, social scheduling, email and CRM, from free options to full suites.",
    tools: ["google-search-console", "semrush", "ahrefs", "buffer", "hubspot", "mailchimp"],
  },
  {
    slug: "designers",
    title: "Best Tools for Designers",
    icon: "🎨",
    blurb: "Design, editing and image prep.",
    intro:
      "From interface design to quick photo edits, these tools cover the common design jobs. Figma and Canva handle layout work, Photopea and Remove.bg handle photo edits, and TinyPNG keeps your final images light.",
    tools: ["figma", "canva", "photopea", "remove-bg", "midjourney", "tinypng"],
  },
  {
    slug: "creators",
    title: "Best Tools for Video and Audio Creators",
    icon: "🎬",
    blurb: "Record, edit and publish video and audio.",
    intro:
      "Creators need a way to record, a way to edit and sometimes a way to add voice. This mix includes free options like OBS Studio and Audacity as well as editors that work from a transcript.",
    tools: ["obs-studio", "capcut", "davinci-resolve", "descript", "audacity", "elevenlabs"],
  },
  {
    slug: "teams",
    title: "Best Tools for Teams",
    icon: "👥",
    blurb: "Planning, documentation and async updates.",
    intro:
      "Teams work better when tasks, documents and updates each have a clear home. These tools cover task boards, wikis, issue tracking and recorded updates so you can cut down on meetings.",
    tools: ["notion", "linear", "trello", "todoist", "loom", "hubspot"],
  },
  {
    slug: "documents",
    title: "Best Tools for Documents and PDFs",
    icon: "📄",
    blurb: "Convert, compress, translate and clean up files.",
    intro:
      "Everyday document jobs include shrinking a PDF for email, merging pages, translating a letter or tidying a draft. Be careful with sensitive files: avoid uploading private documents to online converters.",
    tools: ["smallpdf", "ilovepdf", "pdf2go", "deepl", "grammarly"],
  },
];

export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);
