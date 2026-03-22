import { Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";

export function MessageLoading() {
  const { t } = useTranslation("workspace");
  return (
    <div className="flex items-start gap-3">
      <div className="bg-brand-gradient mt-1 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-xl shadow-sm">
        <Sparkles className="text-brand-gradient-foreground h-3.5 w-3.5 animate-pulse" />
      </div>
      <div className="border-border/60 border-l-primary bg-card/50 flex items-center gap-2 rounded-2xl rounded-tl-sm border border-l-2 px-5 py-4">
        <div className="flex gap-1">
          {[0, 150, 300].map((delay) => (
            <div
              key={delay}
              className="bg-primary h-2 w-2 animate-bounce rounded-full"
              style={{ animationDelay: `${delay}ms` }}
            />
          ))}
        </div>
        <span className="text-muted-foreground/60 ml-1 text-xs">
          {t("analyzingSources")}
        </span>
      </div>
    </div>
  );
}
