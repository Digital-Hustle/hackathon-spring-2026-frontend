export const MessageRole = {
  USER: "user",
  ASSISTANT: "assistant",
} as const;

export type MessageRole = (typeof MessageRole)[keyof typeof MessageRole];

export const MessageStatus = {
  SENT: "sent",
  PENDING: "pending",
  ERROR: "error",
} as const;

export type MessageStatus = (typeof MessageStatus)[keyof typeof MessageStatus];

export interface WorkspaceMessage {
  id: string;
  role: MessageRole;
  content: string;
  createdAt: string;
  sourceReferences: number[];
  status: MessageStatus;
}
