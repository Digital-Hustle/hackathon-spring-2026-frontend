import { ShieldAlert } from "lucide-react";
import { useTranslation } from "react-i18next";

import { useUserStore } from "@/entities/User";
import { getRouteAuth, getRouteMain } from "@/shared/const/router";
import { StatusPage } from "@/widgets/StatusPage";

const ForbiddenPage = () => {
  const { t } = useTranslation();
  const isAuth = Boolean(useUserStore((s) => s.authData));

  return (
    <StatusPage
      code="403"
      title={t("Доступ запрещён")}
      description={t("У вас нет прав для просмотра этой страницы.")}
      Icon={ShieldAlert}
      action={{
        label: t("Вернуться на главную"),
        to: isAuth ? getRouteMain() : getRouteAuth(),
      }}
    />
  );
};

export default ForbiddenPage;
