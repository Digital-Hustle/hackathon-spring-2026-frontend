import type { WorkspaceMessage } from "../model/types/workspaceMessage";

interface UserMessageProps {
  message: WorkspaceMessage;
}

export function UserMessage({ message }: UserMessageProps) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[82%]">
        <div className="bg-brand-gradient text-brand-gradient-foreground rounded-2xl rounded-tr-sm p-4 shadow-sm md:p-5">
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
        </div>
      </div>
    </div>
  );
}
