import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, SelectHTMLAttributes, SVGProps, TextareaHTMLAttributes } from "react";
import type { ButtonSize, ButtonVariant, SectionTone } from "../aliases";
import type { FormId, PatternName, ProductId, ServiceId, StepId } from "../enums";
import type { NavLink, Option, Product, Question, Quote, Row, Service, TeamMember } from "./content";

export interface WithChildren {
  children: ReactNode;
}

export interface WithClassName {
  className?: string;
}

export interface ButtonStyleProps extends WithClassName {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export interface ButtonProps extends ButtonStyleProps, Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> {}

export interface ButtonLinkProps extends ButtonStyleProps, WithChildren {
  href: string;
  "aria-current"?: "page";
}

export interface TextLinkProps extends WithChildren, WithClassName {
  href: string;
}

export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "id"> {
  id: string;
  label: string;
}

export interface TextAreaFieldProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id"> {
  id: string;
  label: string;
}

export interface SelectFieldProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "id" | "children"> {
  id: string;
  label: string;
  options: readonly Option[];
}

export interface FieldShellProps extends WithChildren {
  id: string;
  label: string;
}

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
}

export interface ChoiceGroupProps<Value extends string> {
  label: string;
  options: readonly Option<Value>[];
  value: Value;
  onChange: (value: Value) => void;
}

export interface FormStatusProps {
  formId: FormId;
}

export interface SectionProps extends WithChildren, WithClassName {
  id?: string;
  tone?: SectionTone;
}

export interface PhotoSpaceProps extends WithClassName {
  src?: string;
  alt: string;
  label?: string;
}

export interface RuledRowsProps {
  rows: readonly Row[];
}

export interface QuestionsProps {
  title: string;
  items: readonly Question[];
}

export interface ClosingSectionProps {
  title: string;
  text: string;
  action: NavLink;
}

export interface FormSectionProps extends WithChildren {
  id: string;
  title: string;
  text: string;
}

export interface QuoteBandProps {
  quote: Quote;
}

export interface ProductDotProps {
  color: string;
}

export interface ProductRowProps {
  product: Product;
}

export interface ProductIconProps {
  id: ProductId;
}

export interface ServiceRowProps {
  service: Service;
}

export interface ServiceDrawingProps {
  id: ServiceId;
}

export interface StepDrawingProps {
  id: StepId;
}

export interface PersonCardProps {
  member: TeamMember;
}

export interface PatternPathProps extends Omit<SVGProps<SVGPathElement>, "d" | "ref" | "name"> {
  name: PatternName;
}

export interface LargeRosetteProps extends WithClassName {
  /** Rosettes behind a panel are hidden on narrower windows, so they never run behind words. */
  hideOnPhone?: boolean;
}
