import type { ContactTopic, PatternName, ProductId, ServiceId, StepId } from "../enums";

export interface NavLink {
  label: string;
  href: string;
}

export interface Product {
  id: ProductId;
  name: string;
  /** Who it is for and what it does, for the homepage. */
  description: string;
  /** One line for the list on the About page. */
  tagline: string;
  status: string;
  pattern: PatternName;
  /** Bright colour, for ink backgrounds. */
  colorOnInk: string;
  /** Darker colour, for mist and white backgrounds. */
  colorOnLight: string;
  link?: NavLink;
}

export interface Service {
  id: ServiceId;
  title: string;
  /** Short version for the homepage. */
  summary: string;
  description: string;
  usefulWhen: string[];
}

export interface Row {
  title: string;
  text: string;
}

export interface Question {
  question: string;
  answer: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  /** Path to an upright 4:5 portrait. A flat block is shown until there is one. */
  photo?: string;
}

export interface Quote {
  text: string;
  attribution: string;
}

export interface ContactDetail {
  label: string;
  value: string;
  href?: string;
}

export interface Step {
  id: StepId;
  title: string;
  text: string;
}

export interface IdentityExample {
  label: string;
  token: string;
  waves: number;
}

export interface Option<Value extends string = string> {
  value: Value;
  label: string;
}

export interface TopicOption extends Option<ContactTopic> {
  /** Label of the message field when this topic is picked. */
  prompt: string;
}

export interface InterestOption extends Option {
  topic: ContactTopic;
  product?: ProductId;
}

export interface ForecastPaths {
  past: string;
  ahead: string;
  range: string;
}
