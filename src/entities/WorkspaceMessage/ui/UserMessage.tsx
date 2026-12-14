import type { WorkspaceMessage } from "../model/types/workspaceMessage";

interface UserMessageProps {
  message: WorkspaceMessage;
}

export function UserMessage({ message }: UserMessageProps) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[82%]">
        <div className="bg-secondary text-secondary-foreground rounded-xl p-4 md:p-5">
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
        </div>
      </div>
    </div>
  );
}
