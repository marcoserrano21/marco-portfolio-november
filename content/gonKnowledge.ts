import type { Choice, Message, NodeId } from "./conversation";
import { COURSEWORK_DRIVE_URL } from "./resume";

export type GonAnswer = {
  nodeId?: NodeId;
  messages: Message[];
  choices: Choice[];
  followUps?: Choice[];
  showResume?: boolean;
  openResumeWindow?: boolean;
  triggerTheme?: boolean;
};

const workChoices: Choice[] = [
  { label: "See shipped work", next: "work" },
  { label: "Send a brief", next: "contact" },
];

export const gonFacts = {
  name: "Marco Serrano",
  place: "Orlando, Florida",
  school: "Full Sail University, Digital Marketing BS expected 2027, Business Certificate May 2025",
  calendly: "https://calendly.com/mserran15/30min",
  email: "mserran15@gmail.com",
  coursework: COURSEWORK_DRIVE_URL,
};

export function servicesAnswer(): GonAnswer {
  return {
    messages: [
      {
        kind: "text",
        text: "Freelance work is three paths. Path A is a website refresh in about 4 weeks. Path B is one focused web tool in about 6 weeks. Path C is a 2-week audit that often leads to A or B.",
      },
      {
        kind: "text",
        text: "I do not publish a standing price. Send the problem, the timeline, and a budget range if you have one, and I reply with a written scope. I do not promise a sales number I have not measured.",
      },
    ],
    choices: [
      { label: "Send a brief", next: "contact" },
      { label: "See shipped work", next: "work" },
    ],
  };
}
