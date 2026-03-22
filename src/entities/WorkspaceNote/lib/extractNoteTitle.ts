import type { JSONContent } from "@tiptap/react";

const MAX_TITLE_LENGTH = 60;
const FALLBACK_TITLE = "Без названия";

function normalizeTitle(text: string): string {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (!normalized) return FALLBACK_TITLE;

  return normalized.length > MAX_TITLE_LENGTH
    ? `${normalized.slice(0, MAX_TITLE_LENGTH)}…`
    : normalized;
}

function extractTextFromNode(node: JSONContent): string {
  if (node.type === "text" && node.text) {
    return node.text;
  }

  if (node.type === "hardBreak") {
    return " ";
  }

  if (!node.content?.length) {
    return "";
  }

  return node.content.map(extractTextFromNode).join("");
}

export function extractNoteTitle(content: JSONContent): string {
  if (!content.content?.length) return FALLBACK_TITLE;

  for (const node of content.content) {
    const text = extractTextFromNode(node);
    if (text.trim()) {
      return normalizeTitle(text);
    }
  }

  return FALLBACK_TITLE;
}
