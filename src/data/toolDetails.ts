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
      "Ahrefs is an SEO platform that includes backlink analysis. It also offers keyword research, rank tracking, site audits and tools for studying which pages bring competitors their traffic. It is a paid product, aimed at marketers, agencies and site owners who work on search rankings regularly. Beginners may find the amount of data overwhelming at first.",
    bestFor: ["Backlink analysis", "Keyword and content research", "Competitor research"],
    pros: ["Backlink analysis included", "Reports cover several SEO tasks"],
    cons: ["Paid only", "Can be expensive for hobby sites"],
    alternatives: ["semrush"],
  },
  linear: {
    overview:
      "Linear is an issue tracker and project planning tool built for software teams. It has keyboard shortcuts and a minimal interface. Teams use it to track bugs and tasks, plan sprints and follow product roadmaps. A free plan exists for small teams, and paid plans add more members and features.",
    bestFor: ["Software teams", "Sprint and roadmap planning", "Bug tracking"],
    pros: ["Focused, minimal interface", "Good keyboard shortcuts"],
    cons: ["Built mainly for software teams", "Less flexible than all-in-one workspaces"],
    alternatives: ["notion"],
  },
  perplexity: {
    overview:
      "Perplexity works like a search engine that writes the answer for you. You ask a question, it searches the web and replies with a short summary and numbered source links, so you can check where each claim came from. It is useful for research and quick fact-finding. A free tier is available, and paid plans add more advanced searches. Always open the sources for anything important.",
    bestFor: ["Research and fact-finding", "Quick summaries with sources", "Comparing products or topics"],
    pros: ["Shows sources for its answers", "Fast for research questions", "Free tier available"],
    cons: ["Summaries can still miss nuance", "Best features need a paid plan"],
    alternatives: ["chatgpt", "google-gemini", "claude"],
  },
  "google-gemini": {
    overview:
      "Gemini is Google's AI assistant. You can chat with it to draft text, explain topics, help with code and brainstorm ideas, and in some Google accounts it connects with apps such as Gmail and Docs. A free version is available, and paid Google plans unlock more capable models and higher limits. Features differ by country and account type, so check what your account includes.",
    bestFor: ["Users who live in Google apps", "Everyday writing and questions", "Brainstorming and summaries"],
    pros: ["Free to try with a Google account", "Works with other Google products"],
    cons: ["Features vary by account and region", "Answers need fact-checking"],
    alternatives: ["chatgpt", "claude", "perplexity"],
  },
  photopea: {
    overview:
      "Photopea is an image editor that runs entirely in your browser and looks a lot like Photoshop. It opens PSD files and many other formats, supports layers, masks and filters, and exports to common image types. It is free with ads, and a paid plan removes the ads. It is a handy option when you cannot install desktop software.",
    bestFor: ["Quick photo edits without installing software", "Opening PSD and layered files", "Basic graphic design"],
    pros: ["Free to use", "Familiar layout for Photoshop users", "Runs in the browser"],
    cons: ["Free version shows ads", "Performance depends on your browser and file size"],
    alternatives: ["canva", "figma", "remove-bg"],
  },
  smallpdf: {
    overview:
      "Smallpdf is a web-based PDF toolbox. You can compress, merge, split, convert, sign and edit PDFs without installing anything. The free tier has daily limits on how many tasks you can run, and paid plans lift them. As with any online file tool, avoid uploading documents that contain sensitive personal or financial details.",
    bestFor: ["Occasional PDF tasks", "Signing and converting documents", "Shrinking files for email"],
    pros: ["Clean, simple interface", "Covers many common PDF jobs"],
    cons: ["Free use has daily limits", "Uploading private files to a web service carries some risk"],
    alternatives: ["ilovepdf", "pdf2go"],
  },
  ilovepdf: {
    overview:
      "iLovePDF offers a set of web tools for common PDF jobs: merging, splitting, compressing, converting to and from Office formats, rotating pages and adding page numbers or watermarks. You upload a file, choose the tool and download the result. Free use has limits on file size and number of tasks, and paid plans raise them.",
    bestFor: ["Merging and splitting PDFs", "Compressing large files", "Converting between PDF and Office formats"],
    pros: ["Many tools in one place", "Simple step-by-step flow"],
    cons: ["Free plan has size and task limits", "Not ideal for confidential documents"],
    alternatives: ["smallpdf", "pdf2go"],
  },
  capcut: {
    overview:
      "CapCut is a video editor made for short-form and social media videos. It has templates, automatic captions, filters, transitions and music options, and works on phones and computers. A free version covers the basics, and paid plans add extra effects and cloud features. Check the current licence and export terms before using it for commercial work.",
    bestFor: ["Short social videos", "Adding captions quickly", "Beginners learning video editing"],
    pros: ["Easy to learn", "Many templates and effects"],
    cons: ["Some features need a paid plan", "Less suited to long, complex projects"],
    alternatives: ["davinci-resolve", "descript", "obs-studio"],
  },
  "obs-studio": {
    overview:
      "OBS Studio is free, open-source software for recording your screen and live streaming. You build scenes from sources such as your screen, a webcam and audio, then record to a file or stream to a platform. It is powerful but has a learning curve, and it is a common choice for tutorials, gameplay and webinars.",
    bestFor: ["Screen recording", "Live streaming", "Tutorial and gameplay videos"],
    pros: ["Completely free", "Highly configurable"],
    cons: ["Interface can feel technical at first", "No built-in video editing"],
    alternatives: ["capcut", "loom", "davinci-resolve"],
  },
  "davinci-resolve": {
    overview:
      "DaVinci Resolve is a video editor from Blackmagic Design that combines editing, colour grading, visual effects and audio in one program. The free version is already capable, and a paid Studio version adds extra tools and performance features. It needs a reasonably powerful computer and takes time to learn.",
    bestFor: ["Colour grading and detailed editing", "Longer video projects", "Creators who want to grow into advanced tools"],
    pros: ["Free version available", "Built-in colour grading tools"],
    cons: ["Steep learning curve", "Needs a capable computer"],
    alternatives: ["capcut", "obs-studio"],
  },
  descript: {
    overview:
      "Descript lets you edit audio and video by editing the written transcript. Delete a word from the text and it disappears from the recording. It also offers automatic transcription, filler-word removal and screen recording. It is popular with podcasters and people making talking-head videos. A free plan has limits, and paid plans add more transcription time and features.",
    bestFor: ["Podcast editing", "Talking-head videos", "Cleaning up recordings quickly"],
    pros: ["Text-based editing is fast to learn", "Built-in transcription"],
    cons: ["Free plan has limits", "Less precise than a full audio editor for fine detail"],
    alternatives: ["audacity", "capcut", "elevenlabs"],
  },
  quillbot: {
    overview:
      "QuillBot rewrites text in different tones and styles and also offers a summarizer, grammar checker and citation helper. Students and writers use it to rephrase awkward sentences or condense long passages. The free plan has word limits, and paid plans remove them. If you use it for school or work, follow the rules about original writing that apply to you.",
    bestFor: ["Rephrasing awkward sentences", "Summarizing long passages", "Checking grammar"],
    pros: ["Several writing tools in one", "Free plan available"],
    cons: ["Free plan has word limits", "Rewrites can change your meaning, so review them"],
    alternatives: ["grammarly", "deepl", "chatgpt"],
  },
  deepl: {
    overview:
      "DeepL is a translation service that many people find produces more natural-sounding text than other translators. You can paste text, upload documents or use the apps, and a writing assistant suggests improvements for supported languages. A free tier has limits on length, and paid plans add higher limits and more document features. Check how DeepL handles confidential text before translating sensitive material.",
    bestFor: ["Translating emails and documents", "Polishing text in another language", "Everyday translation"],
    pros: ["Natural-sounding results", "Handles documents as well as text"],
    cons: ["Free tier has limits", "Fewer languages than some competitors"],
    alternatives: ["google-gemini", "quillbot", "grammarly"],
  },
  "github-copilot": {
    overview:
      "GitHub Copilot is an AI coding assistant that works inside editors such as Visual Studio Code. It suggests lines and whole functions as you type and has a chat panel for questions about your code. GitHub offers a limited free tier, with paid plans for heavier use. Treat suggestions like code from a stranger: read and test them before using them.",
    bestFor: ["Autocomplete while coding", "Explaining unfamiliar code", "Writing tests and boilerplate"],
    pros: ["Works inside popular editors", "Large developer community"],
    cons: ["Suggestions can be wrong or insecure", "Heavier use needs a paid plan"],
    alternatives: ["cursor", "visual-studio-code", "claude"],
  },
  "visual-studio-code": {
    overview:
      "Visual Studio Code is a free code editor from Microsoft for Windows, macOS and Linux. It supports almost any programming language through extensions and includes a terminal, debugger and Git tools. Because it is light and customizable, it is one of the most widely used editors, and many AI coding tools are built on or integrate with it.",
    bestFor: ["Web development", "Beginners learning to code", "Almost any language through extensions"],
    pros: ["Free and open to extension", "Huge extension library"],
    cons: ["Needs setup for each language", "Extensions can slow it down"],
    alternatives: ["cursor", "github-copilot", "replit"],
  },
  replit: {
    overview:
      "Replit is an online coding environment. You can write code, run it and host small projects from a browser tab, with no local setup. It supports many languages and has templates, collaboration and AI features. It is a good fit for learning, quick experiments and sharing projects. Free use is limited, and paid plans add resources.",
    bestFor: ["Learning to code", "Quick prototypes", "Sharing small projects"],
    pros: ["No installation", "Easy to share and collaborate"],
    cons: ["Free resources are limited", "Large projects may outgrow it"],
    alternatives: ["visual-studio-code", "cursor", "v0-by-vercel"],
  },
  "google-search-console": {
    overview:
      "Google Search Console is a free tool from Google that shows how your website performs in search. It reports which queries bring visitors, which pages are indexed and what errors Google found, and lets you submit a sitemap. Any site owner who cares about search traffic should set it up. It does not suggest keywords the way paid SEO suites do.",
    bestFor: ["Checking if your pages are indexed", "Seeing which searches lead to your site", "Submitting sitemaps"],
    pros: ["Free and from Google itself", "Shows real search data for your site"],
    cons: ["Only works for sites you own", "Limited keyword research features"],
    alternatives: ["semrush", "ahrefs", "ubersuggest"],
  },
  ubersuggest: {
    overview:
      "Ubersuggest is an SEO tool for keyword ideas, site audits and basic competitor research. It aims to be approachable for small site owners and bloggers, with a limited number of free searches per day and paid plans for more. It is lighter than the large SEO suites, so treat its numbers as estimates.",
    bestFor: ["Small sites and blogs", "Finding keyword ideas", "Basic site audits"],
    pros: ["Beginner-friendly", "Free searches available"],
    cons: ["Free use is limited", "Data is less deep than bigger suites"],
    alternatives: ["semrush", "ahrefs", "google-search-console"],
  },
  buffer: {
    overview:
      "Buffer helps you plan and schedule social media posts across several networks from one dashboard. You can queue posts, see a calendar of what is going out and view basic analytics. A free plan covers a small number of channels, and paid plans add more channels and features. It suits individuals and small teams who want a simple publishing routine.",
    bestFor: ["Scheduling social posts", "Small teams and creators", "Keeping a posting calendar"],
    pros: ["Simple and easy to learn", "Free plan for a few channels"],
    cons: ["Free plan limits channels and scheduled posts", "Not a full social listening suite"],
    alternatives: ["hubspot", "canva", "mailchimp"],
  },
  hubspot: {
    overview:
      "HubSpot is a CRM and marketing platform. It stores contacts, tracks deals and offers forms, email campaigns and reports. A free starter tier covers core CRM features, and paid hubs add automation and advanced reporting. It is well suited to small businesses that want sales and marketing information in one place, but costs can rise quickly as you add features.",
    bestFor: ["Small business CRM", "Collecting leads with forms", "Email marketing"],
    pros: ["Generous free starter tier", "Many tools in one platform"],
    cons: ["Paid tiers get expensive", "Can feel complex for a solo user"],
    alternatives: ["mailchimp", "buffer", "notion"],
  },
  trello: {
    overview:
      "Trello organizes work as cards on boards with lists, a visual system known as kanban. You drag cards from column to column as tasks progress. It is easy to understand, which makes it popular for small projects, personal planning and simple team workflows. A free plan covers basics, and paid plans add views, automation and admin controls.",
    bestFor: ["Simple project boards", "Personal planning", "Small team workflows"],
    pros: ["Very easy to learn", "Visual and flexible"],
    cons: ["Less suited to complex projects", "Advanced features need a paid plan"],
    alternatives: ["notion", "linear", "todoist"],
  },
  todoist: {
    overview:
      "Todoist is a to-do list and task manager. You add tasks with due dates, group them into projects, label and prioritize them and set recurring reminders. It syncs across phone, web and desktop. The free plan covers personal use with some limits, and paid plans add reminders, more projects and extra views.",
    bestFor: ["Personal task lists", "Recurring reminders", "Keeping work and home tasks in one place"],
    pros: ["Clean, quick task entry", "Syncs across devices"],
    cons: ["Some helpful features are paid", "Not built for team project management"],
    alternatives: ["trello", "notion", "linear"],
  },
};
