import { ServiceId } from "@/types";
import type { Question, Service } from "@/types";

export const SERVICES: Service[] = [
  {
    id: ServiceId.Data,
    title: "Big data analysis",
    summary: "See what is happening across your business in one place, and decide from evidence.",
    description: "We bring scattered records together and turn them into figures you can act on.",
    usefulWhen: [
      "Your numbers live in several places and never quite agree",
      "Reports take days, and are out of date when they arrive",
    ],
  },
  {
    id: ServiceId.Predict,
    title: "Predictive analysis",
    summary: "Use your past records to estimate what comes next, such as demand, risk or cost.",
    description: "We use your past records to estimate what comes next, and we show how sure the estimate is.",
    usefulWhen: [
      "You need to plan stock, staff or cash ahead of time",
      "You want to spot risk before it costs you",
    ],
  },
  {
    id: ServiceId.MachineLearning,
    title: "Machine learning",
    summary: "Hand repetitive decisions to a model trained on your data, with your team in control.",
    description: "We train models on your own data to sort, flag or recommend, and your team keeps the final say.",
    usefulWhen: [
      "People spend hours on the same small decision",
      "There is too much coming in to check by hand",
    ],
  },
  {
    id: ServiceId.Security,
    title: "Data security and governance",
    summary: "Control who can see what, keep records accurate and meet your compliance duties.",
    description:
      "We set rules for who can see what, keep records accurate and help you meet your compliance duties.",
    usefulWhen: ["You hold personal or financial information", "You’re not sure who has access to what"],
  },
];

export const SERVICE_QUESTIONS: Question[] = [
  {
    question: "How do I get started?",
    answer:
      "Tell us the problem in your own words. We’ll ask what data you have, then suggest a sensible first step. You don’t need a technical brief.",
  },
  {
    question: "How can AI and big data help my business?",
    answer:
      "Mostly in three ways: seeing what is going on sooner, planning with better estimates, and handing repetitive work to software.",
  },
  {
    question: "What is the difference between AI and machine learning?",
    answer:
      "AI is the broad name for software that does tasks we’d normally need a person for. Machine learning is one way to build it: the software learns patterns from examples instead of following rules someone wrote by hand.",
  },
  {
    question: "What counts as big data?",
    answer:
      "Data that is too large, too fast or too varied for ordinary tools such as a spreadsheet. If yours still fits in one, that’s fine. The same methods can help.",
  },
  {
    question: "Is it safe to use AI with our data?",
    answer:
      "It can be, if access, storage and use are decided up front. The main risks are data reaching people who shouldn’t see it, and models repeating mistakes found in old records. We plan for both from the start.",
  },
];
