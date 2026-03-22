import { ShieldAlert } from "lucide-react";
import { useTranslation } from "react-i18next";

import { useUserStore } from "@/entities/User";
import { getRouteAuth, getRouteMain } from "@/shared/const/router";
import { StatusPage } from "@/widgets/StatusPage";

const ForbiddenPage = () => {
  const { t } = useTranslation("forbidden");
  const isAuth = Boolean(useUserStore((s) => s.authData));

  return (
    <StatusPage
      code="403"
      title={t("accessDenied")}
      description={t("noPermission")}
      Icon={ShieldAlert}
      action={{
        label: t("backToMain"),
        to: isAuth ? getRouteMain() : getRouteAuth(),
      }}
    />
  );
};

export default ForbiddenPage;
