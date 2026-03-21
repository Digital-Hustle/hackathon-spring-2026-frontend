import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import { getRouteProfile } from "@/shared/const/router";
import { shouldShowFieldError } from "@/shared/lib/forms/shouldShowFieldError";
import { Button } from "@/shared/ui/Button/Button";
import { Input } from "@/shared/ui/Input/Input";
import { useRegisterMutation } from "../model/mutation/useRegisterMutation.ts";
import type { RegisterByUsernameParams } from "../model/types/registerSchema.ts";

export const RegisterForm = () => {
  const [serverError, setServerError] = useState<string | null>(null);
  const registerMutation = useRegisterMutation();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, submitCount, isSubmitting },
  } = useForm<RegisterByUsernameParams>({
    defaultValues: {
      username: "",
      password: "",
      passwordConfirmation: "",
    },
    mode: "onTouched",
    reValidateMode: "onChange",
  });

  const watchedValues = watch();
  const password = watchedValues.password;

  const onSubmit = handleSubmit(async (values) => {
    try {
      setServerError(null);
      const data = await registerMutation.mutateAsync(values);
      navigate(getRouteProfile(data.id), { replace: true });
    } catch {
      setServerError("Ошибка регистрации. Проверь данные и попробуй ещё раз.");
    }
  });

  const pending = isSubmitting || registerMutation.isPending;

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-4"
    >
      <Input
        id="register-username"
        label="Username"
        autoComplete="username"
        placeholder="john_doe"
        error={
          shouldShowFieldError(submitCount, watchedValues.username)
            ? errors.username?.message
            : undefined
        }
        {...register("username", {
          required: "Введите username",
          minLength: {
            value: 3,
            message: "Минимум 3 символа",
          },
          pattern: {
            value: /^\S+$/,
            message: "Пробелы запрещены",
          },
        })}
      />

      <Input
        id="register-password"
        type="password"
        label="Password"
        autoComplete="new-password"
        placeholder="••••••••"
        error={
          shouldShowFieldError(submitCount, watchedValues.password)
            ? errors.password?.message
            : undefined
        }
        {...register("password", {
          required: "Введите пароль",
          minLength: {
            value: 6,
            message: "Минимум 6 символов",
          },
          pattern: {
            value: /^\S+$/,
            message: "Пробелы запрещены",
          },
        })}
      />

      <Input
        id="register-password-confirmation"
        type="password"
        label="Confirm password"
        autoComplete="new-password"
        placeholder="••••••••"
        error={
          shouldShowFieldError(submitCount, watchedValues.passwordConfirmation)
            ? errors.passwordConfirmation?.message
            : undefined
        }
        {...register("passwordConfirmation", {
          required: "Подтвердите пароль",
          pattern: {
            value: /^\S+$/,
            message: "Пробелы запрещены",
          },
          validate: (value) => value === password || "Пароли не совпадают",
        })}
      />

      {serverError && (
        <div className="bg-destructive/10 border-destructive/20 rounded-xl border p-3">
          <p className="text-destructive text-sm">{serverError}</p>
        </div>
      )}

      <Button
        type="submit"
        size="lg"
        className="w-full"
        loading={pending}
      >
        {pending ? "Создаю аккаунт…" : "Создать аккаунт"}
      </Button>

      <p className="text-muted-foreground text-xs leading-5">
        Нажимая «Создать аккаунт», ты соглашаешься с условиями сервиса.
      </p>
    </form>
  );
};
