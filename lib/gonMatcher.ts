import { conversation, type NodeId } from "@/content/conversation";
import { COURSEWORK_DRIVE_URL } from "@/content/resume";
import { gonFacts, servicesAnswer, type GonAnswer } from "@/content/gonKnowledge";

export type { GonAnswer };

type Rule = { id: string; patterns: RegExp[]; build: () => GonAnswer };

function fromNode(id: NodeId, openResumeWindow = false): GonAnswer {
  const node = conversation[id];
  return {
    nodeId: id,
    messages: node.messages,
    choices: node.choices,
    followUps: node.followUps,
    showResume: id === "resume",
    openResumeWindow,
  };
}

const rules: Rule[] = [
  {
    id: "theme",
    patterns: [/\b(dark mode|light mode|switch theme|change theme|theme)\b/i],
    build: () => ({
      triggerTheme: true,
      messages: [{ kind: "text", text: "Switched the theme. Both Light and Dark stay high contrast so the type stays readable." }],
      choices: [
        { label: "See shipped work", next: "work" },
        { label: "Send a brief", next: "contact" },
      ],
    }),
  },
  {
    id: "demo",
    patterns: [/\bdemo drive\b/i, /\bwhiteboard\b/i, /\b147\b/, /\bdouble[- ]?book/i, /\bbooking\b/i],
    build: () => ({
      nodeId: "demo-drive-hub",
      messages: [
        {
          kind: "text",
          text: "Demo Drive Hub replaced a floor whiteboard with one shared booking screen across three Orlando locations. Check-ins fell from 3 to 5 minutes to under a minute: 147 drives, 12 advisors, zero double-bookings.",
        },
        { kind: "card", slug: "demo-drive-hub" },
      ],
      choices: [
        { label: "See another project", next: "work" },
        { label: "Need a similar tool?", next: "contact" },
      ],
    }),
  },
  {
    id: "realcost",
    patterns: [/\brealcost\b/i, /\bhourly (pay|wage)\b/i, /\bprice tag\b/i],
    build: () => ({
      nodeId: "realcost",
      messages: [
        {
          kind: "text",
          text: "RealCost turns a price into hours of your own work. Your pay rate stays on your device and never rides in a share link.",
        },
        { kind: "card", slug: "realcost" },
      ],
      choices: [
        { label: "See another project", next: "work" },
        { label: "Send a brief", next: "contact" },
      ],
    }),
  },
  {
    id: "locked",
    patterns: [/\blocked[- ]?in\b/i, /\boffline\b/i, /\bfocus app\b/i],
    build: () => ({
      nodeId: "locked-in",
      messages: [
        {
          kind: "text",
          text: "Locked-In is a daily focus app with three tabs: Today, Proof, and Profile. It works offline and does not ask for an account.",
        },
        { kind: "card", slug: "locked-in" },
      ],
      choices: [
        { label: "See another project", next: "work" },
        { label: "Send a brief", next: "contact" },
      ],
    }),
  },
  {
    id: "essay",
    patterns: [/\bai anxiety\b/i, /\bdeepfake/i, /\bessay\b/i],
    build: () => ({
      nodeId: "the-shape-of-ai-anxiety",
      messages: [
        {
          kind: "text",
          text: "The Shape of AI Anxiety is an interactive essay about deepfakes, AI writing, and fake clips. It explains what changes when seeing something stops counting as proof.",
        },
        { kind: "card", slug: "the-shape-of-ai-anxiety" },
      ],
      choices: [
        { label: "See another project", next: "work" },
        { label: "Send a brief", next: "contact" },
      ],
    }),
  },
  {
    id: "coursework",
    patterns: [/\bcoursework\b/i, /\bfull sail\b/i, /\ba\/b\b/i, /\bseo\b/i, /\bdegree\b/i, /\bschool\b/i],
    build: () => ({
      nodeId: "coursework",
      messages: [
        {
          kind: "text",
          text: `${gonFacts.name} is earning a Digital Marketing degree at Full Sail, expected 2027, after a Business Certificate in 2025. The shared folder includes a retail pricing experiment and a study that scores AI assistants the same way each time.`,
        },
        { kind: "card", slug: "coursework" },
        { kind: "link", label: "Open coursework folder", href: COURSEWORK_DRIVE_URL },
      ],
      choices: [
        { label: "View resume", next: "resume" },
        { label: "See other projects", next: "work" },
      ],
    }),
  },
  {
    id: "pricing",
    patterns: [/\b(price|pricing|cost|rate|budget|quote|how much|charge)\b/i],
    build: () => servicesAnswer(),
  },
  {
    id: "services",
    patterns: [/\b(service|services|path a|path b|path c|website|audit|freelance|hire|mvp|redesign)\b/i],
    build: () => servicesAnswer(),
  },
  {
    id: "timeline",
    patterns: [/\b(timeline|how long|turnaround|weeks)\b/i],
    build: () => ({
      messages: [
        {
          kind: "text",
          text: "A website refresh is about 4 weeks. A focused web tool is about 6 weeks. A short audit is about 2 weeks. Dates assume feedback within two days of each review.",
        },
      ],
      choices: [
        { label: "Send a brief", next: "contact" },
        { label: "See shipped work", next: "work" },
      ],
    }),
  },
  {
    id: "process",
    patterns: [/\b(process|how (do you|does he|does marco) work|approach|revision)\b/i],
    build: () => ({
      messages: [
        {
          kind: "text",
          text: "Marco starts by watching the current workflow, then designs in Figma with two revision rounds, builds on a staging link you can try, tests, and fixes defects for 30 days inside the agreed scope.",
        },
        {
          kind: "text",
          text: "Accounts stay in your name. He does not promise a sales lift he has not measured.",
        },
      ],
      choices: [
        { label: "See Demo Drive Hub", next: "demo-drive-hub" },
        { label: "Send a brief", next: "contact" },
      ],
    }),
  },
  {
    id: "resume",
    patterns: [/\b(resume|cv|experience|career|jobs?)\b/i],
    build: () => fromNode("resume", true),
  },
  {
    id: "metrics",
    patterns: [/\b(metrics|results|impact|147)\b/i],
    build: () => ({
      messages: [
        {
          kind: "text",
          text: "Demo Drive Hub logged 147 drives across three locations, cut check-ins under a minute, and hit zero double-bookings. Earlier roles cut lab reporting about 20%, sped document retrieval about 30%, and helped lift repeat retail clients about 25%.",
        },
        { kind: "card", slug: "demo-drive-hub" },
      ],
      choices: [
        { label: "View resume", next: "resume" },
        { label: "See all projects", next: "work" },
      ],
    }),
  },
  {
    id: "location",
    patterns: [/\b(orlando|florida|remote|where (do|does)|based|relocat)\b/i],
    build: () => ({
      messages: [
        {
          kind: "text",
          text: "Marco is in Orlando, Florida, and works with local or remote teams. He moved from California in 2021 and grew up with time in the Philippines as well.",
        },
      ],
      choices: [
        { label: "View resume", next: "resume" },
        { label: "Read the backstory", next: "about" },
      ],
    }),
  },
  {
    id: "contact",
    patterns: [/\b(contact|email|calendly|call|message|brief|book)\b/i],
    build: () => fromNode("contact"),
  },
  {
    id: "personal",
    patterns: [/\b(lakers|49ers|valorant|anime|hunter|dog|cat|filipino|hobbies)\b/i],
    build: () => fromNode("personal"),
  },
  {
    id: "music",
    patterns: [/\b(music|spotify|playlist|song)\b/i],
    build: () => ({
      messages: [
        {
          kind: "text",
          text: "There is a five-track rotation in the top bar: The Marías, Malcolm Todd and Omar Apollo, A$AP Rocky, keshi, and Travis Scott. Open the track title up top to listen while you look around.",
        },
      ],
      choices: [
        { label: "See shipped work", next: "work" },
        { label: "More personal context", next: "personal" },
      ],
    }),
  },
  {
    id: "projects",
    patterns: [/\b(projects?|portfolio|case stud|work|built|shipped)\b/i],
    build: () => fromNode("work"),
  },
  {
    id: "about",
    patterns: [/\b(who is|about|marco|story|what does he do|background)\b/i],
    build: () => fromNode("about"),
  },
  {
    id: "hi",
    patterns: [/^\s*(hi|hey|hello|yo)\b/i],
    build: () => ({
      messages: [
        {
          kind: "text",
          text: "Hey. I can walk you through the projects, the freelance paths, the resume, or the Full Sail coursework. What do you want first?",
        },
      ],
      choices: [
        { label: "See shipped work", next: "work" },
        { label: "Freelance paths", next: "about" },
        { label: "Send a brief", next: "contact" },
      ],
    }),
  },
];

export function matchGonQuery(raw: string): GonAnswer {
  const text = raw.trim();
  if (!text) return fromNode("start");
  for (const rule of rules) {
    if (rule.patterns.some((pattern) => pattern.test(text))) return rule.build();
  }
  return fromNode("fallback");
}
