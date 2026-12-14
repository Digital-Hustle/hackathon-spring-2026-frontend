import { useTranslation } from "react-i18next";
import { Spinner } from "@/shared/ui/Spinner/Spinner";

export function MessageLoading() {
  const { t } = useTranslation("workspace");
  return (
    <div
      role="status"
      className="bg-card text-muted-foreground flex items-center gap-2 rounded-xl border p-4 text-sm"
    >
      <Spinner />
      {t("analyzingSources")}
    </div>
  );
}
