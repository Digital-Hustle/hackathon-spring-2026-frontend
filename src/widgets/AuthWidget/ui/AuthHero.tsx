import { Suspense } from "react";
import { LottieAnimationAnime } from "@/shared/ui/LottieAnimationAnime";
import { Spinner } from "@/shared/ui/Spinner/Spinner.tsx";

interface AuthHeroProps {
  isLogin: boolean;
}

export function AuthHero({ isLogin }: AuthHeroProps) {
  return (
    <div className="text-primary-foreground relative hidden flex-col overflow-hidden p-6 md:flex lg:p-10">
      <div className="bg-brand-gradient absolute inset-0" />

      <Suspense
        fallback={
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <Spinner className="text-primary-foreground/80 size-10" />
          </div>
        }
      >
        <LottieAnimationAnime speed={0.35} />
      </Suspense>

      <div className="relative z-10 max-w-sm lg:max-w-md">
        <div className="bg-primary-foreground/15 inline-flex rounded-full px-3 py-1 text-xs font-medium">
          Добро пожаловать!
        </div>

        <h1 className="text-primary-foreground mt-4 text-3xl font-semibold tracking-tight lg:mt-6 lg:text-4xl">
          {isLogin ? "С возвращением" : "Добро пожаловать!"}
        </h1>

        <p className="text-primary-foreground/85 mt-3 text-sm leading-6 lg:mt-4 lg:max-w-md lg:text-base">
          {isLogin
            ? "Войди в аккаунт, чтобы продолжить работу с платформой и открыть профиль."
            : "Создай аккаунт и начинай работать с платформой."}
        </p>
      </div>
    </div>
  );
}
