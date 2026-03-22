import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import type { Profile } from "@/entities/Profile";

import { useCreateProfileMutation, useUpdateProfileMutation } from "../../api/mutations";

import {
  mapFormValuesToCreatePayload,
  mapFormValuesToUpdatePayload,
} from "../../lib/mapFormValuesToProfile";
import { mapProfileToFormValues } from "../../lib/mapProfileToFormValues";
import type { EditableProfileFormValues } from "../types/editableProfileFormValues";

const EMPTY_DEFAULTS: EditableProfileFormValues = {
  name: "",
  surname: "",
  dateOfBirth: "",
};

type ProfileCardMode = "edit" | "create";

type UseEditableProfileOptions = {
  profile?: Profile;
  profileId: string;
  mode: ProfileCardMode;
};

export function useEditableProfile(options: UseEditableProfileOptions) {
  const { profile, profileId, mode } = options;
  const isCreateMode = mode === "create";

  const [isEditing, setIsEditing] = useState(isCreateMode);
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<EditableProfileFormValues>({
    defaultValues: profile ? mapProfileToFormValues(profile) : EMPTY_DEFAULTS,
  });

  const updateMutation = useUpdateProfileMutation();
  const createMutation = useCreateProfileMutation();

  useEffect(() => {
    if (!profile || isEditing) return;
    form.reset(mapProfileToFormValues(profile));
  }, [profile, isEditing, form]);

  const handleEdit = useCallback(() => {
    if (isCreateMode) return;
    setServerError(null);
    setIsEditing(true);
  }, [isCreateMode]);

  const handleCancel = useCallback(() => {
    if (isCreateMode) return;
    if (profile) form.reset(mapProfileToFormValues(profile));
    setServerError(null);
    setIsEditing(false);
  }, [isCreateMode, profile, form]);

  const handleFormSubmit = form.handleSubmit(async (values) => {
    try {
      setServerError(null);

      if (isCreateMode) {
        await createMutation.mutateAsync(
          mapFormValuesToCreatePayload({ profileId, values }),
        );
      } else {
        if (!profile) return;
        await updateMutation.mutateAsync(
          mapFormValuesToUpdatePayload({ profile, values }),
        );
      }

      setIsEditing(false);
    } catch {
      setServerError(
        isCreateMode
          ? "Не удалось создать профиль. Попробуйте ещё раз."
          : "Не удалось сохранить профиль. Попробуйте ещё раз.",
      );
    }
  });

  return {
    form,
    isEditing,
    isCreateMode,
    isSubmitting: updateMutation.isPending || createMutation.isPending,
    serverError,
    handleEdit,
    handleCancel,
    handleFormSubmit,
  };
}
