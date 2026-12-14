import { Send } from "lucide-react";
import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/shared/ui/Button/Button";

interface RequestInputProps {
  onSend: (content: string) => void;
  isPending: boolean;
  disabledReason?: string;
}

export function RequestInput({ onSend, isPending, disabledReason }: RequestInputProps) {
  const { t } = useTranslation("workspace");
  const [value, setValue] = useState("");
  const isDisabled = Boolean(disabledReason);

  const handleSend = useCallback(() => {
    const trimmed = value.trim();
    if (!trimmed || isPending || isDisabled) return;
    onSend(trimmed);
    setValue("");
  }, [value, isPending, isDisabled, onSend]);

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
    <div className="bg-background shrink-0 border-t p-3 sm:p-4">
      <div className="mx-auto max-w-2xl">
        <div className="group relative">
          <div className="bg-card group-focus-within:border-ring relative flex items-end gap-2 rounded-2xl border p-2 transition-colors">
            <textarea
              id="workspace-request-input"
              name="workspace-request"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={handleKeyDown}
              aria-label={t("askAboutSources")}
              placeholder={disabledReason ?? t("askAboutSources")}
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
