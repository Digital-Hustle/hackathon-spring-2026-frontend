import { memo } from "react";
import { CenteredLayout } from "@/shared/ui/CenteredLayout/CenteredLayout";
import { AuthWidget } from "@/widgets/AuthWidget";

const AuthPage = () => {
  return (
    <CenteredLayout className="p-4 sm:p-6">
      <AuthWidget />
    </CenteredLayout>
  );
};

export default memo(AuthPage);
