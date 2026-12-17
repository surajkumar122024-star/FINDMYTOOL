export type ToolDetail = {
  overview: string;
  bestFor: string[];
  pros: string[];
  cons: string[];
  alternatives: string[]; // slugs from tools.json
};

// Original write-ups for each listing. Plans and prices change often,
// so the pages tell readers to confirm on the official site.
export const toolDetails: Record<string, ToolDetail> = {
  chatgpt: {
    overview:
      "ChatGPT is OpenAI's chat assistant. You type a request and it answers questions, drafts and rewrites text, explains code and helps you think through problems. It can also work with images and files on supported plans. Because it is so widely used, most tutorials and third-party integrations assume you have it. A free tier exists, and paid plans raise limits and unlock extra features.",
    bestFor: ["Brainstorming and first drafts", "Everyday questions and explanations", "Quick coding help"],
    pros: ["Large ecosystem of guides and integrations", "Good all-round ability", "Free tier available"],
    cons: ["Best features need a paid plan", "Answers can be wrong, so check important facts"],
    alternatives: ["claude", "jasper"],
  },
  midjourney: {
    overview:
      "Midjourney turns written prompts into images. Designers and hobbyists like it because its results tend to look polished and artistic without much prompt tuning. It is a paid service, so look at the current plans on the official site before committing. Expect to iterate: you generate several options, pick one and refine it.",
    bestFor: ["Concept art and mood boards", "Social media visuals", "Creative experiments"],
    pros: ["Distinctive, high-quality style", "Active community with prompt examples"],
    cons: ["Paid only", "Less precise control than a traditional editor"],
    alternatives: ["canva", "figma"],
  },
  "v0-by-vercel": {
    overview:
      "v0 is Vercel's tool for generating interface code from a plain-language description. You describe a page or component, review the preview and copy the React and Tailwind code into your project. It suits developers who want a fast first draft of a layout, not a finished product, and the output should always be reviewed before it ships.",
    bestFor: ["Prototyping UI quickly", "Generating React components", "Learning Tailwind patterns"],
    pros: ["Fast first drafts", "Output fits Next.js projects"],
    cons: ["Generated code needs review", "Free usage is limited"],
    alternatives: ["cursor", "figma"],
  },
  pdf2go: {
    overview:
      "PDF2Go is a browser-based PDF toolbox. You upload a file and can convert it to or from other formats, merge or split pages, compress it, edit it and add a password. There is nothing to install, which makes it handy for one-off jobs on a shared or locked-down computer. Free use has limits, and you should avoid uploading sensitive documents to any online converter.",
    bestFor: ["One-off PDF conversions", "Merging and splitting files", "Compressing PDFs for email"],
    pros: ["No installation", "Covers many common PDF tasks"],
    cons: ["Free plan has size and usage limits", "Uploading private files to a web service carries some risk"],
    alternatives: ["canva", "tinypng"],
  },
  tinypng: {
    overview:
      "TinyPNG reduces image file sizes using smart lossy compression that is usually hard to see by eye. Smaller images make web pages load faster, which helps both visitors and search rankings. You upload images on the site and download the compressed versions. Free use has limits on file count and size, so large batches may need a paid plan.",
    bestFor: ["Speeding up websites", "Shrinking images for email", "Batch compression"],
    pros: ["Very simple to use", "Large size savings"],
    cons: ["Free limits on files and size", "Lossy compression, so keep your originals"],
    alternatives: ["remove-bg", "canva"],
  },
  loom: {
    overview:
      "Loom records your screen, camera and voice and gives you a shareable link right after you stop. It replaces many short meetings and long written explanations, for example bug reports, walkthroughs and quick feedback. Viewers can watch at their own pace and leave comments. A free plan exists with limits on video length and count.",
    bestFor: ["Async team updates", "Product walkthroughs", "Bug reports and feedback"],
    pros: ["Instant share link", "Easy for non-technical people"],
    cons: ["Free plan limits recording length", "Not a full video editor"],
    alternatives: ["notion", "linear"],
  },
  elevenlabs: {
    overview:
      "ElevenLabs converts text into natural-sounding speech in many voices and languages, and also offers voice cloning features. Creators use it for narration, audiobooks and video voiceovers. A free tier allows light use and paid plans add more usage and commercial rights, so read the licence terms before publishing anything made with it. Only clone voices you have permission to use.",
    bestFor: ["Video voiceovers", "Audiobook narration", "Accessibility audio"],
    pros: ["Natural-sounding voices", "Many languages"],
    cons: ["Free tier is limited", "Voice cloning raises consent and licence questions"],
    alternatives: ["audacity"],
  },
  jasper: {
    overview:
      "Jasper is an AI writing product aimed at marketing teams. It produces blog drafts, ad copy, email copy and social posts, and adds brand voice settings and shared workflows on top of the underlying models. It is a paid product and mainly makes sense for teams that publish content regularly. General assistants can cover similar ground at lower cost for individuals.",
    bestFor: ["Marketing copy at scale", "Keeping a consistent brand voice", "Team content workflows"],
    pros: ["Marketing-focused templates", "Team and brand features"],
    cons: ["Paid only", "General assistants can do much of the same work"],
    alternatives: ["chatgpt", "claude", "grammarly"],
  },
  semrush: {
    overview:
      "Semrush bundles keyword research, rank tracking, backlink analysis, site audits and competitor research in one platform. SEO professionals and marketers use it to find topics worth targeting and to see why competitors rank. Plans are paid, with limited free access to some reports. The feature list is long, so expect a learning curve.",
    bestFor: ["Keyword research", "Competitor analysis", "Technical site audits"],
    pros: ["Wide feature set in one place", "Large keyword database"],
    cons: ["Pricey for individuals", "Many features take time to learn"],
    alternatives: ["ahrefs"],
  },
  mailchimp: {
    overview:
      "Mailchimp lets you build subscriber lists, design email campaigns and track opens and clicks. Small businesses and creators use it to run newsletters and simple automations. A free plan exists for small audiences, and paid plans add automation and higher sending limits. Costs tend to rise as your list grows, so compare plans before you commit.",
    bestFor: ["Newsletters", "Small business email", "Basic automation"],
    pros: ["Easy campaign builder", "Free plan for small lists"],
    cons: ["Costs rise as your list grows", "Free plan has limited features"],
    alternatives: ["jasper", "canva"],
  },
  notion: {
    overview:
      "Notion combines documents, databases, task boards and wikis in one workspace. You can start with simple notes and grow into project trackers or a team knowledge base. It is flexible, which also means it takes some setup to organize well. A free plan covers personal use, and paid plans add team features.",
    bestFor: ["Team wikis", "Project and task tracking", "Personal notes"],
    pros: ["Very flexible", "Free personal plan"],
    cons: ["Needs setup time", "Can feel slow with very large workspaces"],
    alternatives: ["linear", "loom"],
  },
  figma: {
    overview:
      "Figma is a collaborative interface design tool that runs in the browser. Teams use it for wireframes, UI design, clickable prototypes and shared design systems. Several people can edit the same file at once, which is its main advantage over desktop-only tools. A free starter plan exists, and larger teams move to paid plans.",
    bestFor: ["UI and UX design", "Team collaboration", "Interactive prototypes"],
    pros: ["Real-time collaboration", "Works in the browser", "Free starter plan"],
    cons: ["Learning curve for beginners", "Team features need paid plans"],
    alternatives: ["canva", "v0-by-vercel"],
  },
  claude: {
    overview:
      "Claude is an AI assistant built by Anthropic. You chat with it to draft and edit text, summarize long documents, analyze data and write or debug code. It handles long inputs well, so it is a common choice for reading reports or working through large codebases. A free tier exists with usage limits, and paid plans raise those limits.",
    bestFor: ["Summarizing long documents", "Drafting and editing text", "Coding help and code review"],
    pros: ["Handles long documents", "Clear, natural writing", "Strong at coding tasks"],
    cons: ["Free tier has usage limits", "Needs fact-checking on specialist topics"],
    alternatives: ["chatgpt", "cursor"],
  },
  canva: {
    overview:
      "Canva is a drag-and-drop design tool for people who are not designers. It offers templates for social posts, presentations, posters, resumes and more, plus a library of images and elements. You can design in the browser and export to common formats. A free plan covers the basics, and paid plans add extra templates, brand tools and resizing.",
    bestFor: ["Social media graphics", "Presentations and posters", "Quick branded designs"],
    pros: ["Huge template library", "Easy for beginners", "Generous free plan"],
    cons: ["Less control than professional design tools", "Some assets need a paid plan"],
    alternatives: ["figma", "midjourney"],
  },
  "remove-bg": {
    overview:
      "Remove.bg removes the background from a photo in a few seconds. You upload an image, the tool detects the subject and you download a version with a transparent background. It is popular for product photos, profile pictures and quick design work. Free downloads are usually lower resolution, with full resolution available through paid options.",
    bestFor: ["Product photos", "Profile pictures", "Quick cut-outs for designs"],
    pros: ["Fast and simple", "Good results on clear subjects"],
    cons: ["Full resolution is not free", "Struggles with fine details like hair on busy backgrounds"],
    alternatives: ["canva", "tinypng"],
  },
  audacity: {
    overview:
      "Audacity is a free, open-source audio editor for Windows, macOS and Linux. You can record, trim, mix and clean up audio, and apply effects such as noise reduction and normalization. It is a long-time favourite for podcasts and voice recordings. The interface looks dated, but the feature set is strong for a free program.",
    bestFor: ["Podcast editing", "Cleaning up voice recordings", "Basic multi-track mixing"],
    pros: ["Completely free", "Works offline on all major systems"],
    cons: ["Dated interface", "Not designed for music production"],
    alternatives: ["elevenlabs"],
  },
  grammarly: {
    overview:
      "Grammarly checks your writing for spelling, grammar, punctuation and clarity as you type. It works in the browser, in many apps and in a desktop editor, and suggests rewrites for tone and concision. The free plan covers basic corrections, while paid plans add deeper style and tone suggestions. Review each suggestion, since it does not always understand your intent.",
    bestFor: ["Emails and reports", "Students and non-native writers", "Polishing final drafts"],
    pros: ["Works across many apps", "Catches common errors quickly"],
    cons: ["Advanced suggestions need a paid plan", "Suggestions can flatten your personal style"],
    alternatives: ["jasper", "chatgpt"],
  },
  cursor: {
    overview:
      "Cursor is a code editor built on the VS Code experience with AI features built in. It can complete code, answer questions about your project and make edits across several files from a chat prompt. It suits developers who want AI help without leaving the editor. Heavier use needs a paid plan, and every AI edit should be reviewed before you commit it.",
    bestFor: ["Everyday development", "Refactoring across files", "Understanding unfamiliar code"],
    pros: ["Familiar editor feel", "AI that can see your project files"],
    cons: ["Heavier use needs a paid plan", "AI edits must be reviewed"],
    alternatives: ["v0-by-vercel", "claude"],
  },
  ahrefs: {
    overview:
      "Ahrefs is an SEO platform known for its backlink data. It also offers keyword research, rank tracking, site audits and tools for studying which pages bring competitors their traffic. It is a paid product, aimed at marketers, agencies and site owners who work on search rankings regularly. Beginners may find the amount of data overwhelming at first.",
    bestFor: ["Backlink analysis", "Keyword and content research", "Competitor research"],
    pros: ["Strong backlink index", "Clear reports"],
    cons: ["Paid only", "Can be expensive for hobby sites"],
    alternatives: ["semrush"],
  },
  linear: {
    overview:
      "Linear is an issue tracker and project planning tool built for software teams. It is known for speed, keyboard shortcuts and a clean interface. Teams use it to track bugs and tasks, plan sprints and follow product roadmaps. A free plan exists for small teams, and paid plans add more members and features.",
    bestFor: ["Software teams", "Sprint and roadmap planning", "Bug tracking"],
    pros: ["Fast, focused interface", "Good keyboard shortcuts"],
    cons: ["Built mainly for software teams", "Less flexible than all-in-one workspaces"],
    alternatives: ["notion"],
  },
};
