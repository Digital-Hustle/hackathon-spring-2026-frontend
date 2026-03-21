import { MessageRole, MessageStatus } from "../model/types/workspaceMessage";
import type { MessageDto } from "../api/dto";
import type { WorkspaceMessage } from "../model/types/workspaceMessage";

export function mapMessageDto(dto: MessageDto): WorkspaceMessage {
  return {
    id: dto.id,
    role: dto.is_user ? MessageRole.USER : MessageRole.ASSISTANT,
    content: dto.content,
    createdAt: dto.created_at,
    sourceReferences: dto.source_references,
    status: MessageStatus.SENT,
  };
}
