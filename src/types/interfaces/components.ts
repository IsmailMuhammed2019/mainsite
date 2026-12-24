import type {
  ButtonHTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  SVGProps,
  TextareaHTMLAttributes,
} from "react";
import type { ButtonSize, ButtonVariant, RosetteBands, SectionTone } from "../aliases";
import type { FormId, PatternName, ProductId, ServiceId, StepId } from "../enums";
import type { NavLink, Option, Question, Quote, Service, TeamMember } from "./content";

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

export interface ButtonProps extends ButtonStyleProps, Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> {
  /** Shows a spinner and stops a second press. */
  isLoading?: boolean;
}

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
  /** What to say when it is required and empty. */
  requiredMessage?: string;
}

export interface TextAreaFieldProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id"> {
  id: string;
  label: string;
  /** What to say when it is required and empty. */
  requiredMessage?: string;
}

export interface SelectFieldProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "id" | "children"> {
  id: string;
  label: string;
  options: readonly Option[];
}

export interface FieldShellProps extends WithChildren {
  id: string;
  label: string;
  error?: string;
  errorId?: string;
}

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
}

export interface ChoiceGroupProps<Value extends string> {
  label: string;
  options: readonly Option<Value>[];
  value: Value;
  onChange: (value: Value) => void;
  /** For a white card. The default is for ink. */
  isOnWhite?: boolean;
}

export interface FormStatusProps {
  formId: FormId;
}

export interface FormSuccessProps extends WithClassName {
  formId: FormId;
  /** Label of the button that brings the form back. */
  again: string;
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

export interface QuestionsProps {
  title: string;
  items: readonly Question[];
}

export interface ClosingSectionProps {
  title: string;
  text: string;
  action: NavLink;
}

export interface PromisesProps {
  link?: NavLink;
}

export interface FormSectionProps extends WithChildren {
  /** Sits under the text, beside the form. */
  aside?: ReactNode;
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

export interface ProductIconProps {
  id: ProductId;
}

export interface ServiceRowProps {
  service: Service;
  /** Its place in the stack, from 0. */
  index: number;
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

export interface LiveRosetteProps extends WithClassName {
  /** The shapes it can take. Keep the array itself constant between renders. */
  patterns: readonly RosetteBands[];
  /** Which shape to show. It morphs when this changes. */
  active?: number;
  lineWidth?: number;
}

export interface RosetteRenderer {
  setActive: (index: number) => void;
  setPaused: (paused: boolean) => void;
  destroy: () => void;
}
