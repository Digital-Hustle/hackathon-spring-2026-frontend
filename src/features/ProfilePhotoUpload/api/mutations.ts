import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import {
  createProfilePhoto,
  updateProfilePhoto,
  profilePhotoKeys,
} from "@/entities/ProfilePhoto";

export const useUploadPhotoMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ profileId, file }: { profileId: string; file: File }) =>
      createProfilePhoto(profileId, file),
    onSuccess: (_data, { profileId }) => {
      void queryClient.invalidateQueries({
        queryKey: profilePhotoKeys.byId(profileId),
      });
    },
    onError: () => {
      toast.error("Не удалось загрузить фото");
    },
  });
};

export const useUpdatePhotoMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ profileId, file }: { profileId: string; file: File }) =>
      updateProfilePhoto(profileId, file),
    onSuccess: (_data, { profileId }) => {
      void queryClient.invalidateQueries({
        queryKey: profilePhotoKeys.byId(profileId),
      });
    },
    onError: () => {
      toast.error("Не удалось обновить фото");
    },
  });
};
