import { Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";

export function EmptyHistory() {
  const { t } = useTranslation("workspace");

  return (
    <div className="py-16 text-center">
      <div className="bg-primary/10 mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl">
        <Sparkles className="text-primary h-7 w-7" />
      </div>
      <h3 className="text-foreground/70 mb-2 font-bold">{t("startDialog")}</h3>
      <p className="text-muted-foreground/60 mx-auto max-w-xs text-sm">
        {t("startDialogDescription")}
      </p>
    </div>
  );
}
