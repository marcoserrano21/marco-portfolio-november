import { COURSEWORK_DRIVE_URL } from "./resume";

export type Project = {
  slug: "demo-drive-hub" | "realcost" | "the-shape-of-ai-anxiety" | "locked-in" | "coursework" | "gon";
  title: string;
  summary: string;
  metric: string;
  tags: string[];
  href?: string;
  hrefLabel?: string;
  visual?: string;
  story: {
    lede: string;
    metrics?: { value: string; label: string }[];
    friction: string;
    shipped: string;
    decisions: { title: string; body: string }[];
    changed: string;
    next: string;
  };
};

export const projects: Project[] = [
  {
    slug: "demo-drive-hub",
    title: "Demo Drive Hub",
    summary:
      "Shared vehicle demo booking app. Replaced a floor whiteboard with one live schedule across three Orlando locations.",
    metric: "147 drives in ~6 weeks · 12 advisors · 0 double-bookings",
    tags: ["Product", "Operations", "Booking", "Live app"],
    href: "https://demo-tracker-studio.vercel.app/",
    visual: "/work/demo-drive-hub.svg",
    story: {
      lede: "When vehicle checkouts live on a dry-erase whiteboard, two advisors can promise the same car before anyone notices.",
      metrics: [
        { value: "147", label: "Drives logged in ~6 weeks" },
        { value: "12", label: "Advisors onboarded in 2 weeks" },
        { value: "0", label: "Double-bookings after launch" },
      ],
      friction:
        "Every demo booking burned 3 to 5 minutes on marker updates and hunting for keys. The floor needed one shared schedule everyone trusted, not a bigger system.",
      shipped:
        "I designed a fast shared booking app with one flow, live vehicle availability, and a handoff log that works on a tablet. After floor testing, it rolled out across three Orlando locations.",
      decisions: [
        {
          title: "One job per screen",
          body: "Book the drive and show who has the vehicle. Extra menus would have slowed advisors mid-shift.",
        },
        {
          title: "Retire the whiteboard",
          body: "If people still checked the physical board, the app failed. Speed had to make the screen the habit.",
        },
        {
          title: "Built for standing use",
          body: "Clear labels and large tap targets so a handoff stays under a minute.",
        },
      ],
      changed:
        "Booking time dropped from 3 to 5 minutes to 30 to 60 seconds. 147 drives, 12 advisors, zero reported double-bookings.",
      next: "Add vehicle readiness notes only if advisors ask, and keep the booking path under a minute.",
    },
  },
  {
    slug: "realcost",
    title: "RealCost",
    summary:
      "Turns a price tag into hours of your work. Your pay rate stays on your device and never rides along in a share link.",
    metric: "Live app · private pay rate · no account required",
    tags: ["Product", "Privacy", "Personal finance", "Live app"],
    href: "https://realcost-xi.vercel.app/",
    visual: "/work/realcost.svg",
    story: {
      lede: "A $180 price tag looks the same to everyone until you translate it into shifts worked.",
      friction:
        "People already send product links to gut-check a purchase. They had no way to compare effort without telling friends what they earn.",
      shipped:
        "I built a calculator that converts prices into work hours, saves Bought, Thinking, and Skipped decisions on your device, and shares only the item price.",
      decisions: [
        {
          title: "Lead with time",
          body: "The store already shows the dollar amount. Hours of work make the trade-off obvious.",
        },
        {
          title: "No sign-up",
          body: "Pay rate and history stay on the device. An account wall kills a one-minute habit.",
        },
        {
          title: "Privacy in the link",
          body: "Share links carry the price only. Pay never leaves the device.",
        },
      ],
      changed:
        "Shipped with a simple rule: sensitive pay numbers stay on your device. The hard part was deciding what not to collect.",
      next: "Watch whether friends finish the comparison before adding broader spending views.",
    },
  },
  {
    slug: "locked-in",
    title: "Locked-In",
    summary: "A daily focus app with three views: Today, Proof, and Profile. It works offline and needs no account.",
    metric: "Live app · Today / Proof / Profile · works offline",
    tags: ["Product", "Focus", "Works offline", "Live app"],
    href: "https://locked-in-marco.vercel.app/",
    visual: "/work/locked-in.svg",
    story: {
      lede: "Most productivity apps reward organizing tasks instead of finishing them.",
      friction:
        "Huge color-coded lists feel productive until the day ends with nothing done. I wanted the next work block, plus an honest record of what finished.",
      shipped:
        "I built a phone-friendly focus app: Today for the current block, Proof for finished work, and Profile for a 30-day look back. Everything stays on the device.",
      decisions: [
        {
          title: "Three jobs, three tabs",
          body: "Today executes. Proof records. Profile reflects. None of them becomes a second to-do list.",
        },
        {
          title: "No setup",
          body: "No login, no cloud account, no nagging reminders before the habit exists.",
        },
        {
          title: "Honest streaks",
          body: "Only core blocks count, and edits stay visible so you cannot fake the history.",
        },
      ],
      changed: "Shipped as a small offline focus tool. Cutting half the usual clutter is what made it usable.",
      next: "Add a simple on-device backup before considering any cloud sync.",
    },
  },
  {
    slug: "the-shape-of-ai-anxiety",
    title: "The Shape of AI Anxiety",
    summary:
      "An interactive essay on deepfakes, AI writing, and fake media. What changes when a clip stops counting as proof.",
    metric: "Live interactive essay",
    tags: ["Essay", "Storytelling", "Trust", "Interactive"],
    href: "https://aihumanagency.vercel.app/",
    visual: "/work/ai-anxiety.svg",
    story: {
      lede: "Seeing a clip used to settle an argument. Now it barely starts one.",
      friction:
        "Fake video and polished AI text are cheap to make. Most commentary swings between hype and panic without a clear picture of what actually changed.",
      shipped:
        "I wrote and designed an interactive essay in short chapters: deepfakes, AI writing, and synthetic scenes. Interaction only shows up where it makes the point clearer.",
      decisions: [
        {
          title: "Three cases, not a forecast",
          body: "Deepfakes, AI writing, and fake visuals. Not a prediction about the year 2040.",
        },
        {
          title: "Calm tone",
          body: "Clear writing carries the argument. Alarmist headlines do not.",
        },
        {
          title: "Reading first",
          body: "Every interactive moment supports the text instead of competing with it.",
        },
      ],
      changed: "Published as a calm visual read. Explaining a noisy topic plainly was the design.",
      next: "End with a ten-second check anyone can use before they trust a clip.",
    },
  },
  {
    slug: "coursework",
    title: "Digital Marketing Coursework",
    summary:
      "Full Sail work: a retail pricing experiment, an AI evaluation study, plus SEO, campaign, and market research projects.",
    metric: "Full Sail University · expected 2027",
    tags: ["Research", "A/B testing", "Analytics", "Campaigns"],
    href: COURSEWORK_DRIVE_URL,
    hrefLabel: "Open coursework folder",
    visual: "/work/coursework.svg",
    story: {
      lede: "A clean page is half the job. Knowing whether a change worked is the other half.",
      friction:
        "Design without a baseline turns into a guess. I wanted practice measuring pricing, campaigns, and research next to the tools I already ship.",
      shipped:
        "Two named studies sit in a public coursework folder: a retail pricing experiment that compares offer variants, and an evaluation system that scores AI assistants against the same criteria. The folder also holds SEO, campaign, and market research work.",
      decisions: [
        {
          title: "Name the studies",
          body: "A pricing experiment and an AI comparison study are easier to judge than a generic class list.",
        },
        {
          title: "Label it as schoolwork",
          body: "This is the measurement practice behind the live projects, not client revenue.",
        },
        {
          title: "Bring it into client work",
          body: "Start with a baseline, then decide what to fix. Do not promise a sales number you have not measured.",
        },
      ],
      changed:
        "A practical research base for a 2027 Digital Marketing degree, sitting next to the live tools instead of in a separate folder nobody opens.",
      next: "Pair a simple measurement plan with the next freelance website or tool.",
    },
  },
  {
    slug: "gon",
    title: "Gon (This Portfolio)",
    summary:
      "A desktop-style portfolio with movable windows, a centered stage, and a guide that answers from this site only.",
    metric: "Desktop layout · Light and Dark · portfolio guide",
    tags: ["Portfolio", "Web design", "Guide", "Accessibility"],
    story: {
      lede: "Most portfolios are either a generic grid or a slow animation that hides the work.",
      friction:
        "I wanted personality and a calm desktop feel, with a path to live proof in one click for a founder, recruiter, or first-time visitor.",
      shipped:
        "A workspace with a centered overview, movable windows, Light and Dark themes, quick search, music in the top bar, a printable resume, and Gon, who answers only from the facts on this site.",
      decisions: [
        {
          title: "Answers stay inside the portfolio",
          body: "Gon does not invent rates, employers, or projects that are not written here.",
        },
        {
          title: "One job per area",
          body: "Music stays in the menu bar. The stage stays focused on the work.",
        },
        {
          title: "Readable in both themes",
          body: "High contrast, keyboard access, and no ad trackers.",
        },
      ],
      changed: "The site shows how I organize a problem before you open a case study.",
      next: "Add short walkthrough clips as the live tools change.",
    },
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
