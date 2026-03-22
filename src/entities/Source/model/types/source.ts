export const SourceType = {
  PDF: "pdf",
  DOC: "doc",
  DOCX: "docx",
  TXT: "txt",
} as const;

export type SourceType = (typeof SourceType)[keyof typeof SourceType];

export const SourceStatus = {
  PENDING: "PENDING",
  PROCESSED: "PROCESSED",
  FAILED: "FAILED",
} as const;

export type SourceStatus = (typeof SourceStatus)[keyof typeof SourceStatus];

export interface Source {
  id: string;
  title: string;
  type: SourceType;
  size: string | null;
  status: SourceStatus;
  includedInContext: boolean;
  createdAt: string;
}
