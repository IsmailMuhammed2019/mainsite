import type { Quote, Row, TeamMember } from "@/types";
import { isPlaceholder } from "@/utils/placeholder";

const BIO = "[TWO SENTENCES: background, and what they lead]";

/** The founder comes first. */
const ALL_MEMBERS: TeamMember[] = [
  {
    id: "didi-hart",
    name: "Dr. Didi Hart",
    role: "Founder and CEO",
    bio: BIO,
    photo: "/images/team/didi-hart.jpg",
  },
  { id: "member-2", name: "[NAME]", role: "[ROLE]", bio: BIO },
  { id: "member-3", name: "[NAME]", role: "[ROLE]", bio: BIO },
];

/** People, the story and the quote each appear as soon as their real words replace the brackets. */
export const TEAM = ALL_MEMBERS.filter(({ name }) => !isPlaceholder(name));

const STORY = "[WHEN AND WHERE THE COMPANY BEGAN, AND THE PROBLEM THAT STARTED IT]";
export const ORIGIN_STORY = isPlaceholder(STORY) ? undefined : STORY;

const QUOTE: Quote = {
  text: "[ONE SENTENCE FROM SOMEONE ON THE TEAM ABOUT WHY THIS WORK MATTERS]",
  attribution: "[NAME, ROLE]",
};
export const TEAM_QUOTE = isPlaceholder(QUOTE.text) ? undefined : QUOTE;

export const PROMISES: Row[] = [
  {
    title: "Built around your problem",
    text: "We start from what you need to decide or do, not from a tool we want to sell.",
  },
  {
    title: "Careful with personal data",
    text: "Our products handle people’s identity, so we treat security as part of the design, not an extra.",
  },
  { title: "Plain about what AI can’t do", text: "When a simpler answer will do the job, we’ll say so." },
];
