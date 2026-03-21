import { AssistantMessage } from "./AssistantMessage";
import { UserMessage } from "./UserMessage";
import { MessageRole } from "../model/types/workspaceMessage";
import type { WorkspaceMessage } from "../model/types/workspaceMessage";

interface MessageBubbleProps {
  message: WorkspaceMessage;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  if (message.role === MessageRole.USER) {
    return <UserMessage message={message} />;
  }

  return <AssistantMessage message={message} />;
}
