import { Navigate } from "react-router-dom";

import { useUserStore } from "@/entities/User";
import { getRouteAuth } from "@/shared/const/router";
import { PageLoader } from "@/widgets/PageLoader";
import type { ReactElement } from "react";

interface RequireAuthProps {
  children: ReactElement;
}

export function RequireAuth({ children }: RequireAuthProps) {
  const authData = useUserStore((state) => state.authData);
  const isAuthInitialized = useUserStore((state) => state.isAuthInitialized);

  if (!isAuthInitialized) {
    return <PageLoader />;
  }

  if (!authData) {
    return (
      <Navigate
        to={getRouteAuth()}
        replace
      />
    );
  }

  return children;
}
