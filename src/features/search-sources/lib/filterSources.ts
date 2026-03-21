import type { Source } from "@/entities/Source";

export function filterSources(sources: Source[], query: string): Source[] {
  const normalized = query.toLowerCase().trim();
  if (!normalized) return sources;

  return sources.filter((s) => s.title.toLowerCase().includes(normalized));
}
