import { memo, Suspense, useCallback } from "react";
import { Route, Routes } from "react-router-dom";
import type { AppRoutesProps } from "@/shared/types/router.ts";
import { AppShell } from "@/widgets/AppShell";
import { PageLoader } from "@/widgets/PageLoader";
import { RedirectIfAuth } from "./RedirectIfAuth";
import { RequireAuth } from "./RequireAuth";
import { routeConfig } from "../config/routeConfig";

const AppRouter = () => {
  const renderWithWrapper = useCallback((route: AppRoutesProps) => {
    const element = <Suspense fallback={<PageLoader />}>{route.element}</Suspense>;

    if (route.authOnly) {
      return (
        <Route
          key={route.path}
          path={route.path}
          element={
            <RequireAuth>
              <AppShell>{element}</AppShell>
            </RequireAuth>
          }
        />
      );
    }

    if (route.guestOnly) {
      return (
        <Route
          key={route.path}
          path={route.path}
          element={<RedirectIfAuth>{element}</RedirectIfAuth>}
        />
      );
    }

    return (
      <Route
        key={route.path}
        path={route.path}
        element={element}
      />
    );
  }, []);

  return <Routes>{Object.values(routeConfig).map(renderWithWrapper)}</Routes>;
};

export default memo(AppRouter);
