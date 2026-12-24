import { ContactTopic, WaitlistInterest } from "@/types";
import type { InterestOption, Option, TopicOption } from "@/types";
import { PRODUCTS } from "./products";

export const TOPIC_OPTIONS: TopicOption[] = [
  { value: ContactTopic.Project, label: "A project", prompt: "What problem are you trying to solve?" },
  { value: ContactTopic.Product, label: "A product", prompt: "What would you like to know?" },
  { value: ContactTopic.Partnership, label: "A partnership", prompt: "What do you have in mind?" },
];

export const PRODUCT_OPTIONS: Option[] = PRODUCTS.map(({ id, name }) => ({ value: id, label: name }));

/** The homepage form asks for topic and product in one question. */
export const INTEREST_OPTIONS: InterestOption[] = [
  { value: "project", label: "An AI or data project", topic: ContactTopic.Project },
  ...PRODUCTS.map(({ id, name }) => ({ value: id, label: name, topic: ContactTopic.Product, product: id })),
  { value: "partnership", label: "A partnership", topic: ContactTopic.Partnership },
];

export const WAITLIST_OPTIONS: Option<WaitlistInterest>[] = [
  { value: WaitlistInterest.Personal, label: "Using VerifyNG myself" },
  { value: WaitlistInterest.Organisation, label: "Using VerifyNG in my organisation" },
  { value: WaitlistInterest.Partnership, label: "A partnership" },
];

/** Shown when a required field is left empty. */
export const REQUIRED = {
  name: "Enter your name",
  email: "Enter your email address, so we can reply",
  message: "Write a few words, so we know how to help",
} as const;

/** The white card forms sit on. */
export const FORM_CARD =
  "form-card flex flex-col gap-5 rounded-panel bg-white p-6 text-ink shadow-[0_50px_90px_-30px_rgb(0_0_0/0.7)] tablet:p-9";
