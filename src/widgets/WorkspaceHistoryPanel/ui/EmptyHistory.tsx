import { useTranslation } from "react-i18next";

export function EmptyHistory() {
  const { t } = useTranslation("workspace");

  return (
    <div className="py-16 text-center">
      <h3 className="text-foreground/70 mb-2 font-bold">{t("startDialog")}</h3>
      <p className="text-muted-foreground mx-auto max-w-xs text-sm">
        {t("startDialogDescription")}
      </p>
    </div>
  );
}
