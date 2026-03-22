import { Camera } from "lucide-react";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
} from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import { ProfileAvatar } from "@/entities/Profile";
import { validatePhotoFile } from "@/entities/ProfilePhoto";
import {
  EditableProfileCard,
  mapFormValuesToCreatePayload,
  useCreateProfileMutation,
  type EditableProfileFormValues,
} from "@/features/EditableProfileCard";
import { useUploadPhotoMutation } from "@/features/ProfilePhotoUpload";
import { ContentContainer } from "@/shared/ui/ContentContainer/ContentContainer";

type CreateProfileViewProps = {
  profileId: string;
};

const EMPTY_DEFAULTS: EditableProfileFormValues = {
  name: "",
  surname: "",
  dateOfBirth: "",
};

export function CreateProfileView({ profileId }: CreateProfileViewProps) {
  const { t } = useTranslation("profile");
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const form = useForm<EditableProfileFormValues>({
    defaultValues: EMPTY_DEFAULTS,
  });

  const createMutation = useCreateProfileMutation();
  const uploadMutation = useUploadPhotoMutation();

  const previewUrl = useMemo(
    () => (pendingFile ? URL.createObjectURL(pendingFile) : null),
    [pendingFile],
  );

  useEffect(() => {
    const url = previewUrl;
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [previewUrl]);

  const openFilePicker = useCallback(() => {
    setFileError(null);
    fileInputRef.current?.click();
  }, []);

  const handleFileChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    e.target.value = "";

    const error = validatePhotoFile(file);
    if (error) {
      setFileError(error);
      return;
    }

    setFileError(null);
    setPendingFile(file);
  }, []);

  const isSubmitting = createMutation.isPending || uploadMutation.isPending;

  const handleSubmit = form.handleSubmit(async (values) => {
    try {
      setServerError(null);

      await createMutation.mutateAsync(
        mapFormValuesToCreatePayload({ profileId, values }),
      );

      if (pendingFile) {
        try {
          await uploadMutation.mutateAsync({ profileId, file: pendingFile });
        } catch {
          /* Profile created, photo upload failed — user can retry later */
        }
      }
    } catch {
      setServerError(t("createProfileError"));
    }
  });

  return (
    <ContentContainer
      size="xl"
      className="py-6 sm:py-8 lg:py-10"
    >
      <div className="grid gap-6">
        <section className="border-border/70 bg-card overflow-hidden rounded-[32px] border px-6 py-6 sm:px-8">
          <button
            type="button"
            onClick={openFilePicker}
            className="group flex items-center gap-4"
          >
            <div className="relative">
              <ProfileAvatar
                src={previewUrl}
                fullName={t("newProfile")}
                variant="card"
              />
              <div className="absolute inset-0 flex items-center justify-center rounded-[30px] bg-black/20 opacity-0 transition group-hover:opacity-100">
                <Camera className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="text-left">
              <p className="text-sm font-medium">{t("profilePhoto")}</p>
              <p className="text-muted-foreground text-xs">
                {pendingFile ? pendingFile.name : t("clickToUpload")}
              </p>
            </div>
          </button>

          {fileError ? (
            <p className="text-destructive mt-3 text-sm">{fileError}</p>
          ) : null}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={handleFileChange}
          />
        </section>

        <EditableProfileCard
          form={form}
          isEditing
          isCreateMode
          isSubmitting={isSubmitting}
          serverError={serverError}
          onSubmit={handleSubmit}
          onEdit={() => {}}
          onCancel={() => {}}
        />
      </div>
    </ContentContainer>
  );
}
