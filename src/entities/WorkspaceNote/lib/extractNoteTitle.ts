import type { JSONContent } from "@tiptap/react";

const MAX_TITLE_LENGTH = 60;
const FALLBACK_TITLE = "Без названия";

export function extractNoteTitle(content: JSONContent): string {
  if (!content.content) return FALLBACK_TITLE;

  for (const node of content.content) {
    if (!node.content) continue;

    for (const child of node.content) {
      if (child.type === "text" && child.text?.trim()) {
        const text = child.text.trim();
        return text.length > MAX_TITLE_LENGTH
          ? `${text.slice(0, MAX_TITLE_LENGTH)}…`
          : text;
      }
    }
  }

  return FALLBACK_TITLE;
}
