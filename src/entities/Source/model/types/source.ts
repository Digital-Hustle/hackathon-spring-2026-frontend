export const SourceType = {
  PDF: "pdf",
  DOC: "doc",
  DOCX: "docx",
  TXT: "txt",
} as const;

export type SourceType = (typeof SourceType)[keyof typeof SourceType];

export interface Source {
  id: string;
  title: string;
  type: SourceType;
  size: string | null;
  includedInContext: boolean;
  createdAt: string;
}
