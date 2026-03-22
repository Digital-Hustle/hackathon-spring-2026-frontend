import { useTranslation } from "react-i18next";
import { Button } from "@/shared/ui/Button/Button";

type EditableProfileCardErrorProps = {
  onRetry?: () => void;
};

export function EditableProfileCardError(props: EditableProfileCardErrorProps) {
  const { t } = useTranslation("profile");
  const { onRetry } = props;

  return (
    <section className="border-border/70 bg-card rounded-[32px] border p-6 sm:p-8">
      <div className="flex flex-col gap-4">
        <div>
          <h2 className="text-xl font-semibold">{t("loadProfileError")}</h2>
          <p className="text-muted-foreground mt-1 text-sm">{t("tryAgain")}</p>
        </div>

        {onRetry ? (
          <div>
            <Button
              type="button"
              onClick={onRetry}
            >
              {t("retry")}
            </Button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
