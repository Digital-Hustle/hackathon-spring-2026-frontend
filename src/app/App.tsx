import { Suspense, useEffect } from "react";
import { Toaster } from "react-hot-toast";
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
  }, []);

  useEffect(() => {
    onForbidden(() => navigate(getRouteForbidden(), { replace: true }));
  }, [navigate]);

  if (!isAuthInitialized) {
    return <PageLoader />;
  }

  return (
    <Suspense fallback="">
      <AppRouter />
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3000,
          style: {
            background: "var(--card)",
            color: "var(--foreground)",
            border: "1px solid var(--border)",
            fontSize: "14px",
          },
          error: {
            style: {
              borderColor: "var(--destructive)",
            },
          },
        }}
        containerStyle={{ top: 16 }}
        gutter={8}
      />
    </Suspense>
  );
}

export default App;
