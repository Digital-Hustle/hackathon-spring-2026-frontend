import { useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { getRouteProfile } from "@/shared/const/router";
import { shouldShowFieldError } from "@/shared/lib/forms/shouldShowFieldError";
import { Button } from "@/shared/ui/Button/Button";
import { Input } from "@/shared/ui/Input/Input";
import { useLoginMutation } from "../model/mutation/useLoginMutation.ts";
import type { LoginByUsernameParams } from "../model/types/loginSchema.ts";

export const LoginForm = () => {
  const [serverError, setServerError] = useState<string | null>(null);
  const { t } = useTranslation("auth");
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
      setServerError(t("loginError"));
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
          required: t("enterUsername"),
          minLength: {
            value: 3,
            message: t("min3Chars"),
          },
          pattern: {
            value: /^\S+$/,
            message: t("noSpaces"),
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
          required: t("enterPassword"),
          minLength: {
            value: 6,
            message: t("min6Chars"),
          },
          pattern: {
            value: /^\S+$/,
            message: t("noSpaces"),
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
        {pending ? t("loggingIn") : t("loginButton")}
      </Button>
    </form>
  );
};
