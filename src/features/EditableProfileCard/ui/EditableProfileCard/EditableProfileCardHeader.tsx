import { Check, PencilLine, Plus, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/shared/ui/Button/Button";

type EditableProfileCardHeaderProps = {
  isEditing: boolean;
  isCreateMode?: boolean;
  isSubmitting?: boolean;
  canEdit?: boolean;
  onEdit: () => void;
  onCancel: () => void;
};

export function EditableProfileCardHeader(props: EditableProfileCardHeaderProps) {
  const { t } = useTranslation("profile");
  const {
    isEditing,
    isCreateMode = false,
    isSubmitting = false,
    canEdit = true,
    onEdit,
    onCancel,
  } = props;

  const title = isCreateMode ? t("createProfile") : t("profileSettings");
  const subtitle = isCreateMode
    ? t("fillDataToCreate")
    : canEdit
      ? t("clickEditToChange")
      : t("viewProfile");

  return (
    <div className="border-border/60 flex flex-col gap-4 border-b px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
        <p className="text-muted-foreground mt-1 text-sm">{subtitle}</p>
      </div>

      {isCreateMode ? (
        <Button
          type="submit"
          className="rounded-2xl"
          loading={isSubmitting}
          disabled={isSubmitting}
        >
          <Plus className="mr-2 h-4 w-4" />
          {isSubmitting ? t("creating") : t("createProfileButton")}
        </Button>
      ) : canEdit && !isEditing ? (
        <Button
          type="button"
          className="rounded-2xl"
          onClick={onEdit}
        >
          <PencilLine className="mr-2 h-4 w-4" />
          {t("editProfile")}
        </Button>
      ) : canEdit && isEditing ? (
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="secondary"
            className="rounded-2xl"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            <X className="mr-2 h-4 w-4" />
            {t("cancel")}
          </Button>

          <Button
            type="submit"
            className="rounded-2xl"
            loading={isSubmitting}
            disabled={isSubmitting}
          >
            <Check className="mr-2 h-4 w-4" />
            {isSubmitting ? t("saving") : t("save")}
          </Button>
        </div>
      ) : null}
    </div>
  );
}
