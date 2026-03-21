import { AlertTriangle } from "lucide-react";
import { useTranslation } from "react-i18next";
import { StatusPage } from "@/widgets/StatusPage";

const ErrorPage = () => {
  const { t } = useTranslation();

  return (
    <StatusPage
      code={t("Ошибка")}
      title={t("Произошла непредвиденная ошибка")}
      description={t("Попробуйте обновить страницу.")}
      Icon={AlertTriangle}
      action={{
        label: t("Обновить страницу"),
        onClick: () => location.reload(),
      }}
    />
  );
};

export default ErrorPage;
