import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
} from "react";
import { useProfilePhotoQuery, validatePhotoFile } from "@/entities/ProfilePhoto";

import { useUploadPhotoMutation, useUpdatePhotoMutation } from "../../api/mutations";

type UseProfilePhotoOptions = {
  profileId: string;
  enabled?: boolean;
};

export function useProfilePhoto({ profileId, enabled = true }: UseProfilePhotoOptions) {
  const { data: photo, isLoading } = useProfilePhotoQuery(profileId, enabled);
  const uploadMutation = useUploadPhotoMutation();
  const updateMutation = useUpdatePhotoMutation();

  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const serverUrl = photo?.url ?? null;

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

  const photoUrl = previewUrl ?? serverUrl;
  const hasExistingPhoto = !!photo;

  const openFilePicker = useCallback(() => {
    setFileError(null);
    fileInputRef.current?.click();
  }, []);

  const handleFileChange = useCallback(
    async (e: ChangeEvent<HTMLInputElement>) => {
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

      try {
        if (hasExistingPhoto) {
          await updateMutation.mutateAsync({ profileId, file });
        } else {
          await uploadMutation.mutateAsync({ profileId, file });
        }
      } catch {
        setFileError("Не удалось загрузить фото. Попробуйте ещё раз.");
      } finally {
        setPendingFile(null);
      }
    },
    [hasExistingPhoto, profileId, uploadMutation, updateMutation],
  );

  return {
    photoUrl,
    isLoading,
    isUploading: uploadMutation.isPending || updateMutation.isPending,
    fileError,
    fileInputRef,
    openFilePicker,
    handleFileChange,
  };
}
