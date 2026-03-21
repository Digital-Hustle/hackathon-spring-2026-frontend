import { useState } from "react";
import { useForm } from "react-hook-form";

import { useNavigate } from "react-router-dom";
import { getRouteProfile } from "@/shared/const/router";
import { shouldShowFieldError } from "@/shared/lib/forms/shouldShowFieldError";
import { Button } from "@/shared/ui/Button/Button";
import { Input } from "@/shared/ui/Input/Input";
import { useLoginMutation } from "../model/mutation/useLoginMutation.ts";
import type { LoginByUsernameParams } from "../model/types/loginSchema.ts";

export const LoginForm = () => {
  const [serverError, setServerError] = useState<string | null>(null);
  const loginMutation = useLoginMutation();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, submitCount, isSubmitting },
  } = useForm<LoginByUsernameParams>({
    defaultValues: {
      username: "",
      password: "",
    },
    mode: "onTouched",
    reValidateMode: "onChange",
  });

  const watchedValues = watch();

  const onSubmit = handleSubmit(async (values) => {
    try {
      setServerError(null);
      const data = await loginMutation.mutateAsync(values);
      navigate(getRouteProfile(data.id), { replace: true });
    } catch {
      setServerError("Ошибка входа. Проверь логин и пароль.");
    }
  });

  const pending = isSubmitting || loginMutation.isPending;

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-4"
    >
      <Input
        id="login-username"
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
        id="login-password"
        type="password"
        label="Password"
        autoComplete="current-password"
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
        {pending ? "Входим…" : "Войти"}
      </Button>
    </form>
  );
};
