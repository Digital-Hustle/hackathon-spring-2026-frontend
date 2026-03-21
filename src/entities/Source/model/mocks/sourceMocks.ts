import { SourceType } from "../types/source";
import type { Source } from "../types/source";

export const MOCK_SOURCES: Source[] = [
  {
    id: "src-1",
    title: "Отчет по уязвимостям 2024.pdf",
    type: SourceType.PDF,
    size: "2.4 МБ",
    includedInContext: true,
    createdAt: "2026-03-15T10:00:00Z",
  },
  {
    id: "src-2",
    title: "Стандарты ISO 27001.docx",
    type: SourceType.DOCX,
    size: "1.8 МБ",
    includedInContext: true,
    createdAt: "2026-03-16T12:00:00Z",
  },
  {
    id: "src-3",
    title: "Аудит сети ЧПУ-станков.doc",
    type: SourceType.DOC,
    size: "890 КБ",
    includedInContext: false,
    createdAt: "2026-03-17T09:30:00Z",
  },
  {
    id: "src-4",
    title: "Инструкция по безопасности.txt",
    type: SourceType.TXT,
    size: "45 КБ",
    includedInContext: true,
    createdAt: "2026-03-18T14:00:00Z",
  },
  {
    id: "src-5",
    title: "Протокол расследования инцидента.pdf",
    type: SourceType.PDF,
    size: "1.1 МБ",
    includedInContext: false,
    createdAt: "2026-03-19T08:00:00Z",
  },
];
