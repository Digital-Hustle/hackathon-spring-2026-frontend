export function shouldShowFieldError(submitCount: number, value: unknown): boolean {
  return submitCount > 0 || Boolean(String(value ?? "").trim());
}
