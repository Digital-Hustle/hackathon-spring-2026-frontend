import React from "react";
import { EditProfileForm } from "../EditProfileForm";
import { EditableProfileCardHeader } from "./EditableProfileCardHeader";
import type { EditableProfileFormValues } from "../../model/types/editableProfileFormValues";
import type { UseFormReturn } from "react-hook-form";

type EditableProfileCardProps = {
  form: UseFormReturn<EditableProfileFormValues>;
  isEditing: boolean;
  isCreateMode?: boolean;
  isSubmitting?: boolean;
  canEdit?: boolean;
  serverError?: string | null;
  onSubmit: React.SubmitEventHandler<HTMLFormElement>;
  onEdit: () => void;
  onCancel: () => void;
};

export function EditableProfileCard(props: EditableProfileCardProps) {
  const {
    form,
    isEditing,
    isCreateMode = false,
    isSubmitting = false,
    canEdit = true,
    serverError,
    onSubmit,
    onEdit,
    onCancel,
  } = props;

  return (
    <form
      onSubmit={onSubmit}
      className="border-border/70 bg-card flex h-full flex-col rounded-[32px] border"
    >
      <EditableProfileCardHeader
        isEditing={isEditing}
        isCreateMode={isCreateMode}
        isSubmitting={isSubmitting}
        canEdit={canEdit}
        onEdit={onEdit}
        onCancel={onCancel}
      />

      {serverError ? (
        <div className="px-5 pt-5 sm:px-6 lg:px-8">
          <div className="border-destructive/20 bg-destructive/10 rounded-2xl border p-3">
            <p className="text-destructive text-sm">{serverError}</p>
          </div>
        </div>
      ) : null}

      <EditProfileForm
        form={form}
        isEditing={isEditing}
      />
    </form>
  );
}
