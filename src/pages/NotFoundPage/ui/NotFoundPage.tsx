import { SearchX } from "lucide-react";
import { useTranslation } from "react-i18next";

import { useUserStore } from "@/entities/User";
import { getRouteAuth, getRouteMain } from "@/shared/const/router";
import { StatusPage } from "@/widgets/StatusPage";

const NotFoundPage = () => {
  const { t } = useTranslation();
  const isAuth = Boolean(useUserStore((s) => s.authData));

  return (
    <StatusPage
      code="404"
      title={t("Страница не найдена")}
      description={t("Похоже, такой страницы не существует или она была перемещена.")}
      Icon={SearchX}
      action={{
        label: t("Вернуться на главную"),
        to: isAuth ? getRouteMain() : getRouteAuth(),
      }}
    />
  );
};

export default NotFoundPage;
