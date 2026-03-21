interface AuthMobileHeaderProps {
  isLogin: boolean;
}

export function AuthMobileHeader({ isLogin }: AuthMobileHeaderProps) {
  return (
    <div className="bg-brand-gradient text-brand-gradient-foreground relative overflow-hidden rounded-2xl p-5 sm:p-6">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.14),transparent_32%)]" />

      <div className="relative z-10">
        <div className="bg-primary-foreground/15 inline-flex rounded-full px-3 py-1 text-xs font-medium">
          Добро пожаловать
        </div>

        <h1 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
          {isLogin ? "С возвращением" : "Создай аккаунт"}
        </h1>

        <p className="text-primary-foreground/85 mt-2 text-sm leading-6 sm:text-base">
          {isLogin
            ? "Войди в аккаунт, чтобы продолжить работу с платформой."
            : "Зарегистрируйся, чтобы начать работу с платформой."}
        </p>
      </div>
    </div>
  );
}
