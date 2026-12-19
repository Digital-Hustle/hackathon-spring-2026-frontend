import { useState } from "react";
import { useTranslation } from "react-i18next";

import { LoginForm } from "@/features/AuthByUsername";
import { RegisterForm } from "@/features/RegisterUserByUsername";
import { Tabs, type TabsItem } from "@/shared/ui/Tabs/Tabs";
import type { AuthView } from "@/widgets/AuthWidget/model/types/authView";

export function AuthWidget({ sessionEnded }: { sessionEnded: boolean }) {
  const { t } = useTranslation("auth");
  const [activeView, setActiveView] = useState<AuthView>(
    sessionEnded ? "login" : "register",
  );

  const authTabItems: TabsItem<AuthView>[] = [
    { value: "login", label: t("login") },
    { value: "register", label: t("register") },
  ];

  const isLogin = activeView === "login";

  return (
    <section className="bg-card w-full max-w-md rounded-xl border p-5 sm:p-8">
      <h1 className="mb-6 text-2xl font-semibold">obCIdian</h1>
      {sessionEnded && (
        <p
          role="status"
          className="mb-4 text-sm"
        >
          {t("sessionEnded")}
        </p>
      )}
      <Tabs
        className="mb-6"
        items={authTabItems}
        value={activeView}
        onChange={setActiveView}
      />
      {isLogin ? <LoginForm /> : <RegisterForm />}
    </section>
  );
}
