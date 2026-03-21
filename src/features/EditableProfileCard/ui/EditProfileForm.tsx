import { CalendarDays } from "lucide-react";
import { shouldShowFieldError } from "@/shared/lib/forms/shouldShowFieldError";
import { Input } from "@/shared/ui/Input/Input";
import type { EditableProfileFormValues } from "../model/types/editableProfileFormValues";
import type { UseFormReturn } from "react-hook-form";

type EditProfileFormProps = {
  form: UseFormReturn<EditableProfileFormValues>;
  isEditing: boolean;
};

export function EditProfileForm(props: EditProfileFormProps) {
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
          label="Имя"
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
            required: "Введите имя",
            minLength: {
              value: 2,
              message: "Минимум 2 символа",
            },
            maxLength: {
              value: 50,
              message: "Максимум 50 символов",
            },
            validate: (value) => value.trim().length > 0 || "Введите имя",
          })}
        />

        <Input
          id="profile-surname"
          label="Фамилия"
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
            required: "Введите фамилию",
            minLength: {
              value: 2,
              message: "Минимум 2 символа",
            },
            maxLength: {
              value: 50,
              message: "Максимум 50 символов",
            },
            validate: (value) => value.trim().length > 0 || "Введите фамилию",
          })}
        />

        <Input
          id="profile-date-of-birth"
          label="Дата рождения"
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
            required: "Введите дату рождения",
            validate: (value) => {
              const pickedDate = new Date(value);
              const now = new Date();

              if (Number.isNaN(pickedDate.getTime())) {
                return "Некорректная дата";
              }

              if (pickedDate > now) {
                return "Дата рождения не может быть в будущем";
              }

              return true;
            },
          })}
        />
      </div>
    </div>
  );
}
