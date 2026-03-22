import { CalendarDays } from "lucide-react";
import { useTranslation } from "react-i18next";
import { shouldShowFieldError } from "@/shared/lib/forms/shouldShowFieldError";
import { Input } from "@/shared/ui/Input/Input";
import type { EditableProfileFormValues } from "../model/types/editableProfileFormValues";
import type { UseFormReturn } from "react-hook-form";

type EditProfileFormProps = {
  form: UseFormReturn<EditableProfileFormValues>;
  isEditing: boolean;
};

export function EditProfileForm(props: EditProfileFormProps) {
  const { t } = useTranslation("profile");
  const { form, isEditing } = props;

  const {
    register,
    watch,
    formState: { errors, submitCount },
  } = form;

  const watchedValues = watch();

  return (
    <div className="flex-1 p-5 sm:p-6 lg:p-8">
      <div className="grid gap-4 md:grid-cols-2 xl:max-w-4xl">
        <Input
          id="profile-name"
          label={t("firstName")}
          disabled={!isEditing}
          size="lg"
          error={
            shouldShowFieldError(submitCount, watchedValues.name)
              ? errors.name?.message
              : undefined
          }
          shellClassName={
            !isEditing ? "bg-muted/35 text-foreground opacity-100" : undefined
          }
          {...register("name", {
            required: t("enterFirstName"),
            minLength: {
              value: 2,
              message: t("min2Chars"),
            },
            maxLength: {
              value: 50,
              message: t("max50Chars"),
            },
            validate: (value) => value.trim().length > 0 || t("enterFirstName"),
          })}
        />

        <Input
          id="profile-surname"
          label={t("lastName")}
          disabled={!isEditing}
          size="lg"
          error={
            shouldShowFieldError(submitCount, watchedValues.surname)
              ? errors.surname?.message
              : undefined
          }
          shellClassName={
            !isEditing ? "bg-muted/35 text-foreground opacity-100" : undefined
          }
          {...register("surname", {
            required: t("enterLastName"),
            minLength: {
              value: 2,
              message: t("min2Chars"),
            },
            maxLength: {
              value: 50,
              message: t("max50Chars"),
            },
            validate: (value) => value.trim().length > 0 || t("enterLastName"),
          })}
        />

        <Input
          id="profile-date-of-birth"
          label={t("dateOfBirth")}
          type="date"
          disabled={!isEditing}
          size="lg"
          leftIcon={<CalendarDays className="h-4 w-4" />}
          error={
            shouldShowFieldError(submitCount, watchedValues.dateOfBirth)
              ? errors.dateOfBirth?.message
              : undefined
          }
          shellClassName={
            !isEditing ? "bg-muted/35 text-foreground opacity-100" : undefined
          }
          {...register("dateOfBirth", {
            required: t("enterDateOfBirth"),
            validate: (value) => {
              const pickedDate = new Date(value);
              const now = new Date();

              if (Number.isNaN(pickedDate.getTime())) {
                return t("invalidDate");
              }

              if (pickedDate > now) {
                return t("dateInFuture");
              }

              return true;
            },
          })}
        />
      </div>
    </div>
  );
}
