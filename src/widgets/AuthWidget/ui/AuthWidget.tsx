import { useState } from "react";
import { useTranslation } from "react-i18next";

import { LoginForm } from "@/features/AuthByUsername";
import { RegisterForm } from "@/features/RegisterUserByUsername";
import { Tabs, type TabsItem } from "@/shared/ui/Tabs/Tabs";
import type { AuthView } from "@/widgets/AuthWidget/model/types/authView";
import { AuthHero } from "./AuthHero";
import { AuthMobileHeader } from "./AuthMobileHeader";

export function AuthWidget() {
  const { t } = useTranslation("auth");
  const [activeView, setActiveView] = useState<AuthView>("register");

  const authTabItems: TabsItem<AuthView>[] = [
    { value: "login", label: t("login") },
    { value: "register", label: t("register") },
  ];

  const isLogin = activeView === "login";

  return (
    <div className="bg-card border-border w-full max-w-lg overflow-hidden rounded-3xl border shadow-sm md:grid md:min-h-[520px] md:max-w-6xl md:grid-cols-2 lg:min-h-[650px]">
      <AuthHero isLogin={isLogin} />

      <div className="flex items-center justify-center p-4 sm:p-6 lg:p-10">
        <div className="w-full max-w-md">
          <div className="mb-4 md:hidden">
            <AuthMobileHeader isLogin={isLogin} />
          </div>

          <Tabs
            className="mb-6"
            items={authTabItems}
            value={activeView}
            onChange={setActiveView}
          />

          {isLogin ? <LoginForm /> : <RegisterForm />}
        </div>
      </div>
    </div>
  );
}
