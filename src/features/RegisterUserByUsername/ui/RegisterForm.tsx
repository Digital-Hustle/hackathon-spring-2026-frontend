import { useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import { getRouteProfile } from "@/shared/const/router";
import { shouldShowFieldError } from "@/shared/lib/forms/shouldShowFieldError";
import { Button } from "@/shared/ui/Button/Button";
import { Input } from "@/shared/ui/Input/Input";
import { useRegisterMutation } from "../model/mutation/useRegisterMutation.ts";
import type { RegisterByUsernameParams } from "../model/types/registerSchema.ts";

export const RegisterForm = () => {
  const [serverError, setServerError] = useState<string | null>(null);
  const { t } = useTranslation("auth");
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
      setServerError(t("registerError"));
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
          required: t("confirmPassword"),
          pattern: {
            value: /^\S+$/,
            message: t("noSpaces"),
          },
          validate: (value) => value === password || t("passwordsMismatch"),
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
        {pending ? t("creatingAccount") : t("createAccount")}
      </Button>

      <p className="text-muted-foreground text-xs leading-5">{t("termsAgreement")}</p>
    </form>
  );
};
