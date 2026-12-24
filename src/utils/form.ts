/** Reads a text field, trimmed. Missing and empty fields become undefined. */
export function getOptionalText(data: FormData, name: string): string | undefined {
  const value = data.get(name);
  return typeof value === "string" ? value.trim() || undefined : undefined;
}

export function getText(data: FormData, name: string): string {
  return getOptionalText(data, name) ?? "";
}
