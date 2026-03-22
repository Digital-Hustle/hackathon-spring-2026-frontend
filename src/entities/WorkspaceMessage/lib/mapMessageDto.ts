import { MessageRole, MessageStatus } from "../model/types/workspaceMessage";
import type { MessageDto } from "../api/dto";
import type { WorkspaceMessage } from "../model/types/workspaceMessage";

export function mapMessageDto(dto: MessageDto): WorkspaceMessage {
  return {
    id: crypto.randomUUID(),
    role: dto.ownedByUser ? MessageRole.USER : MessageRole.ASSISTANT,
    content: dto.content,
    createdAt: "",
    sourceReferences: [],
    status: MessageStatus.SENT,
  };
}
