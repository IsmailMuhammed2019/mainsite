"use client";

import { useState } from "react";
import { Button, Checkbox, ChoiceGroup, SelectField, TextAreaField, TextField } from "@/components/ui";
import { FORM_CARD, PRODUCT_OPTIONS, REQUIRED, TOPIC_OPTIONS } from "@/constants/forms";
import { useFormSubmit } from "@/hooks/use-form-submit";
import { useAppStore } from "@/store";
import { ContactTopic, FormId } from "@/types";
import type { ProductId } from "@/types";
import { cn } from "@/utils/cn";
import { getOptionalText, getText } from "@/utils/form";
import { FormStatus } from "./form-status";
import { FormSuccess } from "./form-success";

/** The questions change with the topic. */
export function ContactForm() {
  const [topic, setTopic] = useState(ContactTopic.Project);
  const sendMessage = useAppStore((state) => state.sendMessage);
  const { isLoading, isSuccess, formProps } = useFormSubmit(FormId.Contact, (data) =>
    sendMessage({
      source: FormId.Contact,
      topic,
      name: getText(data, "name"),
      email: getText(data, "email"),
      message: getText(data, "message"),
      product: getOptionalText(data, "product") as ProductId | undefined,
      organisation: getOptionalText(data, "organisation"),
      newsletter: data.has("newsletter"),
    }),
  );
  const prompt = TOPIC_OPTIONS.find((option) => option.value === topic)?.prompt ?? "Message";
  const card = cn(FORM_CARD, "animate-rise [animation-delay:150ms]");

  if (isSuccess) return <FormSuccess formId={FormId.Contact} again="Send another message" className={card} />;

  return (
    <form {...formProps} className={card}>
      <ChoiceGroup label="What is it about?" options={TOPIC_OPTIONS} value={topic} onChange={setTopic} isOnWhite />
      <div className="grid gap-5 split:grid-cols-2">
        <TextField
          id="contact-name"
          name="name"
          label="Name"
          autoComplete="name"
          required
          requiredMessage={REQUIRED.name}
        />
        <TextField
          id="contact-email"
          name="email"
          type="email"
          label="Email address"
          autoComplete="email"
          placeholder="you@example.com"
          required
          requiredMessage={REQUIRED.email}
        />
      </div>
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
      <TextAreaField
        id="contact-message"
        name="message"
        label={prompt}
        rows={5}
        required
        requiredMessage={REQUIRED.message}
      />
      <Checkbox name="newsletter" label="Send me occasional news about your products" />
      <FormStatus formId={FormId.Contact} />
      <Button type="submit" variant="send" isLoading={isLoading}>
        Send message
      </Button>
    </form>
  );
}
