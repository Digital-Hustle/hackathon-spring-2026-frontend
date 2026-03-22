import { SearchX } from "lucide-react";
import { useTranslation } from "react-i18next";

import { useUserStore } from "@/entities/User";
import { getRouteAuth, getRouteMain } from "@/shared/const/router";
import { StatusPage } from "@/widgets/StatusPage";

const NotFoundPage = () => {
  const { t } = useTranslation("notFound");
  const isAuth = Boolean(useUserStore((s) => s.authData));

  return (
    <StatusPage
      code="404"
      title={t("pageNotFound")}
      description={t("pageNotFoundDescription")}
      Icon={SearchX}
      action={{
        label: t("backToMain"),
        to: isAuth ? getRouteMain() : getRouteAuth(),
      }}
    />
  );
};

export default NotFoundPage;
