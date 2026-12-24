import { StepId } from "@/types";
import type { IdentityExample, Question, Step } from "@/types";

/** Made-up tokens. The demo is labelled "Example only". */
export const IDENTITY_EXAMPLES: IdentityExample[] = [
  { label: "Bank", token: "4821 7730", waves: 12 },
  { label: "School", token: "1956 0284", waves: 8 },
  { label: "Licensing", token: "7302 6618", waves: 18 },
];

export const VERIFYNG_STEPS: Step[] = [
  {
    id: StepId.LivePhoto,
    title: "1. Take a live photo",
    text: "The app captures a high-resolution picture of you as you are now, not one from your gallery.",
  },
  {
    id: StepId.MatchId,
    title: "2. We match it to your ID",
    text: "VerifyNG compares your face with the picture on your government-issued ID. This is what stops someone using a card that isn’t theirs.",
  },
  {
    id: StepId.ShareToken,
    title: "3. Share your token",
    text: "You get a token to give to the bank, school or licensing office that asked. They get a real-time answer.",
  },
];

export const VERIFYNG_QUESTIONS: Question[] = [
  {
    question: "When can I use VerifyNG?",
    answer: "[LAUNCH DATE]. People on the waitlist will be among the first to use it.",
  },
  { question: "Which IDs can I use?", answer: "Government-issued photo ID. [LIST OF ACCEPTED IDS]" },
  {
    question: "What happens to my photo and ID?",
    answer: "[WHAT YOU STORE, FOR HOW LONG, AND HOW TO DELETE IT]",
  },
];
