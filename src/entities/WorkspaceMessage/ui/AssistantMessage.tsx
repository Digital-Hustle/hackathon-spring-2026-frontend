import { Copy, Sparkles } from "lucide-react";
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
    <div className="flex justify-start">
      <div className="bg-brand-gradient mt-1 mr-3 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-xl shadow-sm">
        <Sparkles className="text-brand-gradient-foreground h-3.5 w-3.5" />
      </div>

      <div className="max-w-none flex-1">
        <div className="border-border/60 border-l-primary bg-card/50 rounded-2xl rounded-tl-sm border border-l-2 p-4 backdrop-blur-md md:p-5">
          <p className="text-primary mb-3 text-[10px] font-bold tracking-widest uppercase">
            obCIdian AI
          </p>
          <div className="prose prose-sm dark:prose-invert max-w-none">
            <p className="text-foreground/85 text-sm leading-relaxed whitespace-pre-wrap">
              {message.content}
            </p>
          </div>

          <div className="border-border/30 mt-4 flex items-center justify-end border-t pt-3">
            <button
              onClick={handleCopy}
              className="text-muted-foreground/50 hover:text-muted-foreground flex items-center gap-1 text-[10px] transition-colors"
            >
              <Copy className="h-3 w-3" />
              {copied ? t("copied") : t("copy")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
