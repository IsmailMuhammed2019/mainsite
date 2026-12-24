"use client";

import { Button, SelectField, TextAreaField, TextField } from "@/components/ui";
import { FORM_CARD, INTEREST_OPTIONS, REQUIRED } from "@/constants/forms";
import { useFormSubmit } from "@/hooks/use-form-submit";
import { useAppStore } from "@/store";
import { ContactTopic, FormId } from "@/types";
import { getText } from "@/utils/form";
import { FormStatus } from "./form-status";
import { FormSuccess } from "./form-success";

export function HomeContactForm() {
  const sendMessage = useAppStore((state) => state.sendMessage);
  const { isLoading, isSuccess, formProps } = useFormSubmit(FormId.HomeContact, (data) => {
    const interest = INTEREST_OPTIONS.find((option) => option.value === data.get("interest"));
    return sendMessage({
      source: FormId.HomeContact,
      topic: interest?.topic ?? ContactTopic.Project,
      product: interest?.product,
      name: getText(data, "name"),
      email: getText(data, "email"),
      message: getText(data, "message"),
    });
  });

  if (isSuccess) return <FormSuccess formId={FormId.HomeContact} again="Send another message" className={FORM_CARD} />;

  return (
    <form {...formProps} className={FORM_CARD}>
      <TextField id="home-name" name="name" label="Name" autoComplete="name" required requiredMessage={REQUIRED.name} />
      <TextField
        id="home-email"
        name="email"
        type="email"
        label="Email address"
        autoComplete="email"
        placeholder="you@example.com"
        required
        requiredMessage={REQUIRED.email}
      />
      <SelectField id="home-interest" name="interest" label="I’m interested in" options={INTEREST_OPTIONS} />
      <TextAreaField
        id="home-message"
        name="message"
        label="Message"
        rows={4}
        required
        requiredMessage={REQUIRED.message}
      />
      <FormStatus formId={FormId.HomeContact} />
      <Button type="submit" variant="send" isLoading={isLoading}>
        Send message
      </Button>
    </form>
  );
}
