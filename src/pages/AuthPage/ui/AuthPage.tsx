import { memo } from "react";
import { useUserStore } from "@/entities/User";
import { CenteredLayout } from "@/shared/ui/CenteredLayout/CenteredLayout";
import { AuthWidget } from "@/widgets/AuthWidget";

const AuthPage = () => {
  const sessionEnded = useUserStore((state) => state.sessionEnded);

  return (
    <CenteredLayout className="p-4 sm:p-6">
      <AuthWidget
        key={sessionEnded ? "reauth" : "guest"}
        sessionEnded={sessionEnded}
      />
    </CenteredLayout>
  );
};

export default memo(AuthPage);
