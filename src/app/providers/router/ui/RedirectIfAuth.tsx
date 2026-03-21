import { Navigate } from "react-router-dom";

import { useUserStore } from "@/entities/User";
import { getRouteMain } from "@/shared/const/router";
import { PageLoader } from "@/widgets/PageLoader";
import type { ReactElement } from "react";

interface RedirectIfAuthProps {
  children: ReactElement;
}

export function RedirectIfAuth({ children }: RedirectIfAuthProps) {
  const authData = useUserStore((state) => state.authData);
  const isAuthInitialized = useUserStore((state) => state.isAuthInitialized);

  if (!isAuthInitialized) {
    return <PageLoader />;
  }

  if (authData) {
    return (
      <Navigate
        to={getRouteMain()}
        replace
      />
    );
  }

  return children;
}
