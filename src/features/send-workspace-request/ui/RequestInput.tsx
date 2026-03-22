import { Send } from "lucide-react";
import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/shared/ui/Button/Button";
import { SuggestedPrompts } from "./SuggestedPrompts";

interface RequestInputProps {
  onSend: (content: string) => void;
  isPending: boolean;
  isDisabled?: boolean;
}

export function RequestInput({
  onSend,
  isPending,
  isDisabled = false,
}: RequestInputProps) {
  const { t } = useTranslation("workspace");
  const [value, setValue] = useState("");

  const handleSend = useCallback(() => {
    const trimmed = value.trim();
    if (!trimmed || isPending || isDisabled) return;
    onSend(trimmed);
    setValue("");
  }, [value, isPending, isDisabled, onSend]);

  const handlePromptSend = useCallback(
    (text: string) => {
      if (isPending || isDisabled) return;
      onSend(text);
    },
    [isPending, isDisabled, onSend],
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    },
    [handleSend],
  );

  return (
    <div className="from-background via-background/95 pointer-events-none absolute right-0 bottom-0 left-0 z-20 bg-gradient-to-t to-transparent px-4 pt-16 pb-4">
      <div className="pointer-events-auto mx-auto max-w-2xl">
        <SuggestedPrompts
          onSelect={handlePromptSend}
          disabled={isDisabled}
        />

        <div className="group relative">
          <div className="from-primary/20 absolute -inset-0.5 rounded-2xl bg-gradient-to-r to-blue-500/20 opacity-0 blur transition duration-500 group-focus-within:opacity-100" />
          <div className="border-border/60 bg-card/80 group-focus-within:border-border relative flex items-end gap-2 rounded-2xl border p-2 backdrop-blur-2xl transition-colors">
            <textarea
              id="workspace-request-input"
              name="workspace-request"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={isDisabled ? t("uploadAtLeastOneFile") : t("askAboutSources")}
              disabled={isDisabled}
              className="text-foreground placeholder:text-muted-foreground/40 max-h-32 min-h-[52px] flex-1 resize-none bg-transparent px-4 py-3 text-sm focus:outline-none"
              rows={1}
            />
            <Button
              size="icon-lg"
              aria-label={t("sendMessage")}
              onClick={handleSend}
              disabled={isDisabled || !value.trim() || isPending}
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
