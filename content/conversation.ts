import type { Project } from "./projects";

export type NodeId =
  | "start"
  | "about"
  | "personal"
  | "work"
  | Project["slug"]
  | "resume"
  | "contact"
  | "thanks"
  | "returning"
  | "fallback";

export type Message =
  | { kind: "text"; text: string }
  | { kind: "card"; slug: Project["slug"] }
  | { kind: "form" }
  | { kind: "link"; label: string; href: string };

export type Choice = { label: string; next: NodeId; event?: string };
export type ConversationNode = {
  id: NodeId;
  messages: Message[];
  choices: Choice[];
  followUps?: Choice[];
};

const projectNode = (id: Project["slug"], title: string, blurb: string): ConversationNode => ({
  id,
  messages: [
    { kind: "text", text: `Here is ${title}.` },
    { kind: "text", text: blurb },
    { kind: "card", slug: id },
  ],
  choices: [
    { label: "See another project", next: "work" },
    { label: "Send a brief", next: "contact" },
  ],
});

export const conversation: Record<NodeId, ConversationNode> = {
  start: {
    id: "start",
    messages: [
      {
        kind: "text",
        text: "I am Gon. I answer from Marco's portfolio only, so you can skip the menus.",
      },
      {
        kind: "text",
        text: "Ask about the work, the freelance paths, the resume, or the backstory.",
      },
    ],
    choices: [
      { label: "See shipped work", next: "work" },
      { label: "Send a brief", next: "contact" },
      { label: "Read the backstory", next: "about" },
    ],
  },
  about: {
    id: "about",
    messages: [
      {
        kind: "text",
        text: "I am Marco Serrano, based in Orlando. I study Digital Marketing at Full Sail (expected 2027) and I build the smaller website or tool that removes a real bottleneck.",
      },
      {
        kind: "text",
        text: "Most of my work starts with watching real people hesitate, work around clunky tools, or repeat the same manual step five times a shift. Once you see the real bottleneck, the software usually gets smaller, not bigger.",
      },
      {
        kind: "text",
        text: "Freelance work follows three paths: a website refresh, a focused web tool, or a short audit before either one. A good brief names the problem, the timeline, and a budget range if you have one. I quote after that. I do not publish a fake price.",
      },
    ],
    choices: [
      { label: "See shipped work", next: "work" },
      { label: "Send a brief", next: "contact" },
    ],
    followUps: [{ label: "More personal context", next: "personal" }],
  },
  personal: {
    id: "personal",
    messages: [
      {
        kind: "text",
        text: "Filipino. I have lived in the Philippines, California, and Florida. Moved from California to Orlando in 2021, which basically meant trading earthquakes for humidity.",
      },
      {
        kind: "text",
        text: "Off the screen, home is my partner, family, one dog, and two cats. I follow the Lakers, 49ers, and Paper Rex, queue Valorant and Marvel Rivals, and still rank Hunter x Hunter at the top.",
      },
      {
        kind: "text",
        text: "Consistency beats burnout. I build around real energy and real life instead of pretending 3 AM grind culture produces good design.",
      },
    ],
    choices: [
      { label: "See shipped work", next: "work" },
      { label: "Send a brief", next: "contact" },
    ],
  },
  work: {
    id: "work",
    messages: [
      {
        kind: "text",
        text: "Six pieces: a shared vehicle booking tool, a private price-to-hours calculator, an offline focus app, an interactive essay, this portfolio, and Full Sail research including a pricing experiment and an AI comparison study.",
      },
    ],
    choices: [
      { label: "Demo Drive Hub", next: "demo-drive-hub" },
      { label: "RealCost", next: "realcost" },
      { label: "Locked-In", next: "locked-in" },
      { label: "The Shape of AI Anxiety", next: "the-shape-of-ai-anxiety" },
      { label: "Digital marketing coursework", next: "coursework" },
      { label: "Gon (this portfolio)", next: "gon" },
    ],
  },
  "demo-drive-hub": projectNode(
    "demo-drive-hub",
    "Demo Drive Hub",
    "A shared vehicle booking app that replaced a dry-erase whiteboard across three Orlando locations. Check-ins dropped from 3 to 5 minutes to under a minute across 147 drives.",
  ),
  "the-shape-of-ai-anxiety": projectNode(
    "the-shape-of-ai-anxiety",
    "The Shape of AI Anxiety",
    "An interactive essay examining deepfakes, language models, and synthetic media. Focused on what breaks when visual proof stops being reliable.",
  ),
  realcost: projectNode(
    "realcost",
    "RealCost",
    "Turns sticker prices into hours of work. Your pay rate stays on your device and never enters a share link.",
  ),
  "locked-in": projectNode(
    "locked-in",
    "Locked-In",
    "An offline daily focus app with three views: Today, Proof, and Profile. Built for finishing a block, not sorting a list.",
  ),
  coursework: projectNode(
    "coursework",
    "Digital Marketing Coursework",
    "Full Sail research: a retail pricing experiment, an AI comparison study, plus SEO, campaign, and market research in a shared folder.",
  ),
  gon: projectNode(
    "gon",
    "Gon (this portfolio)",
    "A desktop-style portfolio with movable windows, a centered stage, and answers that stay inside the facts on this site.",
  ),
  resume: {
    id: "resume",
    messages: [
      {
        kind: "text",
        text: "Here is the resume. Product tooling, operations, data analysis, and Full Sail Digital Marketing (expected 2027). Use Print / Save PDF at the top if you want a clean copy.",
      },
    ],
    choices: [
      { label: "See shipped work", next: "work" },
      { label: "Send a brief", next: "contact" },
    ],
  },
  contact: {
    id: "contact",
    messages: [
      {
        kind: "text",
        text: "Share the problem, your timeline, and a rough budget if you have one. This goes straight to me, not the script.",
      },
      { kind: "form" },
    ],
    choices: [{ label: "Back to projects", next: "work" }],
  },
  thanks: {
    id: "thanks",
    messages: [
      {
        kind: "text",
        text: "Got it. I reply by email first. If a quick call is easier, grab 30 minutes on Calendly.",
      },
      {
        kind: "link",
        label: "Book a 30-min call",
        href: "https://calendly.com/mserran15/30min",
      },
    ],
    choices: [{ label: "Back to projects", next: "work" }],
  },
  returning: {
    id: "returning",
    messages: [
      {
        kind: "text",
        text: "Welcome back. Pick up where you left off or jump straight to a project.",
      },
    ],
    choices: [
      { label: "Browse projects", next: "work" },
      { label: "Send a brief", next: "contact" },
    ],
  },
  fallback: {
    id: "fallback",
    messages: [
      {
        kind: "text",
        text: "I answer from Marco's portfolio. I do not have that one. Ask about the work, the freelance paths, the resume, or the coursework.",
      },
    ],
    choices: [
      { label: "Projects", next: "work" },
      { label: "Send a brief", next: "contact" },
      { label: "About me", next: "about" },
    ],
  },
};

export const composerSuggestions: { label: string; next: NodeId }[] = [
  { label: "Shipped work", next: "work" },
  { label: "Demo Drive Hub", next: "demo-drive-hub" },
  { label: "Send a brief", next: "contact" },
  { label: "Resume", next: "resume" },
  { label: "About me", next: "about" },
];

export const uiCopy = {
  everything: "Everything",
  menuTitle: "Everything",
  close: "Close",
  composerPlaceholder: "Ask about projects, services, pricing process, or the resume",
  send: "Send",
  privacy: "Anonymous page views and choices may be counted. No cookies or personal information.",
  suggestionsLabel: "Try asking",
  form: {
    name: "Name",
    email: "Email",
    message: "Project",
    namePlaceholder: "Marco Serrano",
    emailPlaceholder: "mserran15@gmail.com",
    messagePlaceholder: "The problem you want fixed, target timeline, and rough budget if you have one",
    send: "Send message",
    sending: "Sending...",
    error: "That did not go through. Use the direct email link below instead.",
    success: "Message received. I will follow up by email, or you can book 30 minutes directly.",
    fallback: "Email me instead",
    bookCall: "Book a call",
    skipForm: "Rather talk live?",
    bookDirect: "Book a 30-min call directly.",
    cleanBriefs: "Specific briefs get faster answers.",
    directFallback: "Email me directly or grab 30 minutes on Calendly.",
  },
  email: "mserran15@gmail.com",
  calendly: "https://calendly.com/mserran15/30min",
  resume: "/resume",
  socialsHeading: "Socials",
  navHeading: "Navigate",
};

export const desktopCopy = {
  loading: "Starting Gon",
  loadingDetail: "Loading portfolio",
  skipLoading: "Skip intro",
  menu: "Portfolio",
  window: "Gon",
  dock: "Portfolio apps",
  minimize: "Minimize window",
  maximize: "Enter full screen",
  restore: "Exit full screen",
  close: "Close window",
  desktopChat: "Open Gon",
  notesTitle: "About me",
  notesLabel: "Notes",
  projectsTitle: "Projects",
  projectsIntro: "Real friction, smaller tools, live links. Start wherever the problem looks familiar.",
  contactTitle: "Message me",
  contactIntro:
    "Need a website, a small team tool, or a short audit first? Name the problem, the timeline, and a budget range if you have one. This goes to me, not Gon. I reply with a scope. I do not publish a standing price.",
  backToProjects: "Back to projects",
  caseStudy: "Case study",
  discussCta: "Discuss a similar problem",
  openLive: "Open live project",
  apps: {
    chat: "Gon",
    work: "Projects",
    about: "Notes",
    contact: "Message",
    resume: "Resume",
    theme: "Change theme",
  },
};

export const socialLinks = [
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/marco-serrano25/" },
  { id: "github", label: "GitHub", href: "https://github.com/marcoserrano21" },
  { id: "figma", label: "Figma", href: "https://www.figma.com/@marcoserrano2" },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/maaaaarrcoooo/" },
  { id: "x", label: "X", href: "https://x.com/marco_x0001" },
  { id: "spotify", label: "Spotify", href: "https://open.spotify.com/user/marco0520" },
] as const;

export type NoteBlock =
  | { kind: "heading"; text: string }
  | { kind: "paragraph"; text: string };

export type DesktopNote = {
  id: string;
  title: string;
  readTime?: string;
  blocks: NoteBlock[];
};

export const desktopNotes: DesktopNote[] = [
  {
    id: "about",
    title: "About me",
    readTime: "2 min read",
    blocks: [
      {
        kind: "paragraph",
        text: "Most bad tools fail because nobody watched the person using them. In 2023, half my week in a lab and operations role was repetitive tracking. It felt like emptying the ocean with a spoon.",
      },
      {
        kind: "paragraph",
        text: "I stopped accepting the broken process and started building cleaner templates and small dashboards. That was the first time I noticed I like turning messy routines into calm systems.",
      },
      { kind: "heading", text: "The insight" },
      {
        kind: "paragraph",
        text: "Instead of just accepting the broken workflow, I started building cleaner templates and small dashboards to cut the busywork. That was the first time I noticed how much I enjoy turning messy human processes into calm, obvious systems.",
      },
      {
        kind: "paragraph",
        text: "My path here was not a straight line. I am Filipino and have lived in the Philippines, California, and Florida. Moving from California to Orlando in 2021 meant trading earthquakes for humidity, which ended up being the reset I needed to rethink what I actually wanted to build.",
      },
      {
        kind: "paragraph",
        text: "In 2024 I tested the waters with a Business Certificate at Full Sail University. It was useful, just too safe. In 2025, while doing analytical work and watching AI tools reshape everyday operations, I committed to the Digital Marketing BS program (expected 2027) so data, strategy, and interface design could sit under one roof.",
      },
      { kind: "heading", text: "From observing friction to shipping fixes" },
      {
        kind: "paragraph",
        text: "Working on a high-volume automotive retail floor sharpened that instinct fast. Every day you see real hesitation, communication gaps, and clunky workarounds up close.",
      },
      {
        kind: "paragraph",
        text: "When vehicle demo bookings kept stalling on a dry-erase whiteboard, I built Demo Drive Hub as one shared booking app. Check-ins dropped from 3 to 5 minutes to 30 to 60 seconds across three Orlando locations: 147 drives, 12 advisors, zero double-bookings.",
      },
      {
        kind: "paragraph",
        text: "That build changed how I see my own work. Data is useless if the screen feels like filing taxes, and clean UI is useless if it ignores how people behave ten seconds before they click.",
      },
      { kind: "heading", text: "What comes next" },
      {
        kind: "paragraph",
        text: "Right now I package freelance work as three clear paths: a website refresh, a focused web tool, or a short audit first. I am still learning in public. By 2031 I want to lead a product team that turns messy information into simple tools. Until then I keep shipping the smaller fix.",
      },
      {
        kind: "paragraph",
        text: "Off the clock, my time goes to my partner, family, one dog, and two cats. I watch the Lakers, 49ers, and Paper Rex, play Valorant and Marvel Rivals, and still think Hunter x Hunter has the best power system in anime. Good systems work better when the person building them is not burned out.",
      },
      {
        kind: "paragraph",
        text: "Long term, I am building toward leading product and UX teams that turn complex data into simple, humane tools. Until then, I keep spotting friction and shipping smaller things that fix it.",
      },
    ],
  },
  {
    id: "now",
    title: "Right now",
    readTime: "1 min read",
    blocks: [
      {
        kind: "paragraph",
        text: "My week runs on tight blocks and realistic energy, not hustle theater.",
      },
      {
        kind: "paragraph",
        text: "Tuesday through Saturday I work on a fast-paced retail operations floor in Orlando. That daily exposure to real customer behavior is still the best product research I have.",
      },
      {
        kind: "paragraph",
        text: "Full Sail coursework hits every Wednesday and Sunday at 11:59 PM. I plan build sessions around those deadlines and protect sleep, because tired design decisions always turn into weird layout bugs later.",
      },
      {
        kind: "paragraph",
        text: "Sunday and Monday are for training. On the freelance side I am taking select website, tool, and audit projects, and I am tightening the live work already in this portfolio.",
      },
    ],
  },
  {
    id: "ideas",
    title: "App ideas",
    readTime: "1 min read",
    blocks: [
      {
        kind: "paragraph",
        text: "Good product ideas usually come from catching small, annoying habits in the wild, not staring at a blank brainstorm doc. These are the concepts I keep coming back to when build hours open up.",
      },
      { kind: "heading", text: "MemoryMuse (Concept)" },
      {
        kind: "paragraph",
        text: "Every group chat loses great links, reels, and photos inside three days of messages. MemoryMuse is a lightweight way for small groups to resurface saved media without scrolling back six months.",
      },
      { kind: "heading", text: "Lightwork (Prototype)" },
      {
        kind: "paragraph",
        text: "An energy-aware daily planner for your phone. It matches tasks to the energy you actually have, instead of shaming you with overdue badges.",
      },
      { kind: "heading", text: "Shared Grocery List (Zero Nagging Edition)" },
      {
        kind: "paragraph",
        text: "A fast shared grocery list that syncs cleanly and does nothing else. No streaks, no badges, no push notifications asking why I have not logged spinach in four days.",
      },
    ],
  },
  {
    id: "principles",
    title: "How I work",
    readTime: "1 min read",
    blocks: [
      {
        kind: "paragraph",
        text: "Most teams overcomplicate software early because adding features feels safer than making a clear choice. Here is how I approach builds.",
      },
      { kind: "heading", text: "Discovery, then design, then build" },
      {
        kind: "paragraph",
        text: "Client work follows five steps: discovery, design in Figma with two revision rounds, a build you can try on a staging link, testing, then 30 days of fixes inside the agreed scope. New features get a separate quote.",
      },
      {
        kind: "paragraph",
        text: "Accounts stay in your name. I only ask for the access the work needs. I do not promise a traffic or sales number I have not measured. I promise a baseline, a clear plan, and work that is tested before it ships.",
      },
      { kind: "heading", text: "Start with behavior, not decoration" },
      {
        kind: "paragraph",
        text: "Before sketching a screen, I look at what people already do, where they get stuck, and what workaround they invented. People pay for the outcome, not a feature list.",
      },
      { kind: "heading", text: "Design is how a product thinks" },
      {
        kind: "paragraph",
        text: "A clean visual layer cannot rescue a confused flow. Think of a Valorant comp with five duelists and no smokes: individually flashy, completely broken the second the round starts. Simplicity scales better than cleverness.",
      },
      { kind: "heading", text: "Privacy and accessibility belong in v1" },
      {
        kind: "paragraph",
        text: "Clear contrast, keyboard access, and keeping sensitive details on the visitor's device (like pay in RealCost) are day-one choices, not a Friday polish pass.",
      },
      { kind: "heading", text: "Ship the smaller slice first" },
      {
        kind: "paragraph",
        text: "Momentum beats planning theater. One working version that real people can click teaches more in a weekend than a month of debating edge cases in a doc.",
      },
    ],
  },
  {
    id: "services",
    title: "Services",
    readTime: "2 min read",
    blocks: [
      {
        kind: "paragraph",
        text: "Freelance work ships under Serrano Studio. I handle research, design, build, and testing myself. You pick a path. I send a written quote after I understand the problem. Prices are not listed here because every scope is different.",
      },
      { kind: "heading", text: "Path A: Website refresh (about 4 weeks)" },
      {
        kind: "paragraph",
        text: "A review of the current site, a simpler page structure, designs for desktop and phone, a responsive build, basic search setup, and 30 days of fixes after launch.",
      },
      { kind: "heading", text: "Path B: Focused web tool (about 6 weeks)" },
      {
        kind: "paragraph",
        text: "One core flow, not a feature pile. We agree what version one includes, I prototype it, build it, test it with you, and support defects for 30 days.",
      },
      { kind: "heading", text: "Path C: Product and experience audit (about 2 weeks)" },
      {
        kind: "paragraph",
        text: "A short look at what is broken and what to do next. You get a prioritized report, sketches of the top fixes, and a now / next / later plan. This often leads to Path A or B.",
      },
      { kind: "heading", text: "Add-ons" },
      {
        kind: "paragraph",
        text: "A launch kit covers search basics, analytics, a welcome email layout, and a 90-day content calendar. A dashboard add-on is a simple visual report your team can actually open.",
      },
      { kind: "heading", text: "What I do not do" },
      {
        kind: "paragraph",
        text: "Logo systems, photography, print packaging, motion graphics, ad management, and legal or security certification. If you need those, bring a specialist and I will design around their work.",
      },
      {
        kind: "paragraph",
        text: "Send a brief from Message, or book 30 minutes. Name the problem, the timeline, and a budget range if you have one.",
      },
    ],
  },
];

export const fieldNotes: { id: string; tag: string; text: string }[] = [
  {
    id: "whiteboard",
    tag: "Field note · Operations",
    text: "A dry-erase whiteboard lost to a single booking screen. 147 demo drives later, nobody asked for the markers back.",
  },
  {
    id: "gon-honesty",
    tag: "Field note · Systems",
    text: "Gon answers from this portfolio only. If it is not written here, he will say so instead of inventing it.",
  },
  {
    id: "spoon",
    tag: "Field note · Observation",
    text: "Bad internal tools make people empty the ocean with a spoon. Most of my job is spotting the leak and cutting three steps out of the flow.",
  },
  {
    id: "realcost",
    tag: "Field note · Privacy",
    text: "I do not promise a sales number I have not measured. I promise a baseline, a plan, and work that is tested before it ships.",
  },
  {
    id: "pace",
    tag: "Field note · Off the clock",
    text: "Lakers, 49ers, Paper Rex, Hunter x Hunter, one dog, two cats. A sustainable pace produces sharper interfaces than burnout cosplay.",
  },
];
