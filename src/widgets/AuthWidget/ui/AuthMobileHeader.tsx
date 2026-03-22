import { useTranslation } from "react-i18next";

interface AuthMobileHeaderProps {
  isLogin: boolean;
}

export function AuthMobileHeader({ isLogin }: AuthMobileHeaderProps) {
  const { t } = useTranslation("auth");

  return (
    <div className="bg-brand-gradient text-brand-gradient-foreground relative overflow-hidden rounded-2xl p-5 sm:p-6">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.14),transparent_32%)]" />

      <div className="relative z-10">
        <div className="bg-primary-foreground/15 inline-flex rounded-full px-3 py-1.5 text-sm font-medium">
          {t("welcome")}
        </div>

        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          {isLogin ? t("welcomeBack") : t("createAccount")}
        </h1>

        <p className="mt-3 text-base leading-7 text-white/90 sm:text-lg">
          {isLogin ? t("loginDescriptionShort") : t("registerDescriptionShort")}
        </p>
      </div>
    </div>
  );
}
