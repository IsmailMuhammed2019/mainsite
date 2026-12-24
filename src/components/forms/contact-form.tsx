"use client";

import { useState } from "react";
import type { SubmitEvent } from "react";
import { Button, Checkbox, ChoiceGroup, SelectField, TextAreaField, TextField } from "@/components/ui";
import { PRODUCT_OPTIONS, TOPIC_OPTIONS } from "@/constants/forms";
import { useFormRequest } from "@/hooks/use-form-request";
import { useAppStore } from "@/store";
import { ContactTopic, FormId } from "@/types";
import type { ProductId } from "@/types";
import { getOptionalText, getText } from "@/utils/form";
import { FormStatus } from "./form-status";

/** The questions change with the topic. */
export function ContactForm() {
  const [topic, setTopic] = useState(ContactTopic.Project);
  const sendMessage = useAppStore((state) => state.sendMessage);
  const { isLoading } = useFormRequest(FormId.Contact);
  const prompt = TOPIC_OPTIONS.find((option) => option.value === topic)?.prompt ?? "Message";

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const sent = await sendMessage({
      source: FormId.Contact,
      topic,
      name: getText(data, "name"),
      email: getText(data, "email"),
      message: getText(data, "message"),
      product: getOptionalText(data, "product") as ProductId | undefined,
      organisation: getOptionalText(data, "organisation"),
      newsletter: data.has("newsletter"),
    });
    if (sent) form.reset();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="on-dark flex flex-col gap-5 rounded-panel bg-ink p-8 text-white max-tablet:p-6"
    >
      <ChoiceGroup label="What is it about?" options={TOPIC_OPTIONS} value={topic} onChange={setTopic} />
      <TextField id="contact-name" name="name" label="Name" autoComplete="name" required />
      <TextField id="contact-email" name="email" type="email" label="Email address" autoComplete="email" required />
      {topic === ContactTopic.Product ? (
        <SelectField id="contact-product" name="product" label="Which product?" options={PRODUCT_OPTIONS} />
      ) : (
        <TextField
          id="contact-organisation"
          name="organisation"
          label="Organisation (optional)"
          autoComplete="organization"
        />
      )}
      <TextAreaField id="contact-message" name="message" label={prompt} rows={5} required />
      <Checkbox name="newsletter" label="Send me occasional news about your products" />
      <Button type="submit" variant="light" disabled={isLoading}>
        Send message
      </Button>
      <FormStatus formId={FormId.Contact} />
    </form>
  );
}
