import { Copy } from "lucide-react";
import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import type { WorkspaceMessage } from "../model/types/workspaceMessage";

interface AssistantMessageProps {
  message: WorkspaceMessage;
}

export function AssistantMessage({ message }: AssistantMessageProps) {
  const { t } = useTranslation("workspace");
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [message.content]);

  return (
    <div className="bg-card rounded-xl border p-4 md:p-5">
      <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
      <div className="mt-3 flex justify-end">
        <button
          type="button"
          onClick={handleCopy}
          className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 rounded px-2 py-1 text-xs"
        >
          <Copy className="size-3" />
          {copied ? t("copied") : t("copy")}
        </button>
      </div>
    </div>
  );
}
