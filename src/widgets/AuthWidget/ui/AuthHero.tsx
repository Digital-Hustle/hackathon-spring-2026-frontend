import { Suspense } from "react";
import { useTranslation } from "react-i18next";
import { LottieAnimationAnime } from "@/shared/ui/LottieAnimationAnime";
import { Spinner } from "@/shared/ui/Spinner/Spinner";

interface AuthHeroProps {
  isLogin: boolean;
}

export function AuthHero({ isLogin }: AuthHeroProps) {
  const { t } = useTranslation("auth");

  return (
    <div className="relative hidden flex-col overflow-hidden p-8 md:flex lg:p-12">
      <div className="bg-brand-gradient absolute inset-0" />

      <Suspense
        fallback={
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <Spinner className="size-10 text-white/80" />
          </div>
        }
      >
        <LottieAnimationAnime />
      </Suspense>

      <div className="relative z-10 max-w-sm lg:max-w-md">
        <div className="bg-primary-foreground/15 inline-flex rounded-full px-3 py-1 text-xs font-medium">
          {t("welcome")}
        </div>

        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white lg:mt-6 lg:text-4xl">
          {isLogin ? t("welcomeBack") : t("createAccount")}
        </h1>

        <p className="mt-3 text-sm leading-6 text-white/85 lg:mt-4 lg:max-w-md lg:text-base">
          {isLogin ? t("loginDescription") : t("registerDescription")}
        </p>
      </div>
    </div>
  );
}
