import { Suspense, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AppRouter } from "@/app/providers/router";
import { useUserStore, initAuthData } from "@/entities/User";
import { onForbidden } from "@/shared/api/api";
import { getRouteForbidden } from "@/shared/const/router";
import { PageLoader } from "@/widgets/PageLoader";

function App() {
  const isAuthInitialized = useUserStore((state) => state.isAuthInitialized);
  const navigate = useNavigate();

  useEffect(() => {
    void initAuthData();
    onForbidden(() => navigate(getRouteForbidden(), { replace: true }));
  }, [navigate]);

  if (!isAuthInitialized) {
    return <PageLoader />;
  }

  return (
    <Suspense fallback="">
      <AppRouter />
    </Suspense>
  );
}

export default App;
