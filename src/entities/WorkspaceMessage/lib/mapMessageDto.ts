import { MessageRole, MessageStatus } from "../model/types/workspaceMessage";
import type { MessageDto } from "../api/dto";
import type { WorkspaceMessage } from "../model/types/workspaceMessage";

// Rendering keys only: the API does not include message IDs.
let nextHistoryKey = 0;

export function mapMessageDto(dto: MessageDto): WorkspaceMessage {
  return {
    id: `history-${++nextHistoryKey}`,
    role: dto.ownedByUser ? MessageRole.USER : MessageRole.ASSISTANT,
    content: dto.content,
    createdAt: "",
    sourceReferences: [],
    status: MessageStatus.SENT,
  };
}
