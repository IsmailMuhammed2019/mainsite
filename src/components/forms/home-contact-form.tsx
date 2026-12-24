"use client";

import type { SubmitEvent } from "react";
import { Button, SelectField, TextAreaField, TextField } from "@/components/ui";
import { INTEREST_OPTIONS } from "@/constants/forms";
import { useFormRequest } from "@/hooks/use-form-request";
import { useAppStore } from "@/store";
import { ContactTopic, FormId } from "@/types";
import { getText } from "@/utils/form";
import { FormStatus } from "./form-status";

export function HomeContactForm() {
  const sendMessage = useAppStore((state) => state.sendMessage);
  const { isLoading } = useFormRequest(FormId.HomeContact);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const interest = INTEREST_OPTIONS.find((option) => option.value === data.get("interest"));

    const sent = await sendMessage({
      source: FormId.HomeContact,
      topic: interest?.topic ?? ContactTopic.Project,
      product: interest?.product,
      name: getText(data, "name"),
      email: getText(data, "email"),
      message: getText(data, "message"),
    });
    if (sent) form.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="form-card flex flex-col gap-4.5 rounded-panel bg-white p-8 text-ink">
      <TextField id="home-name" name="name" label="Name" autoComplete="name" required />
      <TextField id="home-email" name="email" type="email" label="Email address" autoComplete="email" required />
      <SelectField id="home-interest" name="interest" label="I’m interested in" options={INTEREST_OPTIONS} />
      <TextAreaField id="home-message" name="message" label="Message" rows={4} required />
      <Button type="submit" variant="send" disabled={isLoading}>
        Send message
      </Button>
      <FormStatus formId={FormId.HomeContact} />
    </form>
  );
}
