import type { Quote, Row, TeamMember } from "@/types";

const BIO = "[TWO SENTENCES: background, and what they lead]";

export const TEAM: TeamMember[] = [
  { id: "didi-hart", name: "Dr. Didi Hart", role: "Founder and CEO", bio: BIO },
  { id: "member-2", name: "[NAME]", role: "[ROLE]", bio: BIO },
  { id: "member-3", name: "[NAME]", role: "[ROLE]", bio: BIO },
];

export const ORIGIN_STORY = [
  "[WHEN AND WHERE THE COMPANY BEGAN, AND THE PROBLEM THAT STARTED IT]",
  "Today we bring 10 years of experience in AI and big data to two kinds of work: products of our own, starting with VerifyNG, and systems we build for clients.",
];

export const TEAM_QUOTE: Quote = {
  text: "[ONE SENTENCE FROM SOMEONE ON THE TEAM ABOUT WHY THIS WORK MATTERS]",
  attribution: "[NAME, ROLE]",
};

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
