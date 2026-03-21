import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createProfilePhoto, getProfilePhoto, updateProfilePhoto } from "./api";

export const profilePhotoKeys = {
  all: ["profile-photo"] as const,
  byId: (profileId: string) => ["profile-photo", profileId] as const,
};

export const useProfilePhotoQuery = (profileId: string, enabled = true) =>
  useQuery({
    queryKey: profilePhotoKeys.byId(profileId),
    queryFn: () => getProfilePhoto(profileId),
    enabled: Boolean(profileId) && enabled,
    retry: (failureCount, error) => {
      if (
        typeof error === "object" &&
        error !== null &&
        "response" in error &&
        (error as { response?: { status?: number } }).response?.status === 404
      ) {
        return false;
      }
      return failureCount < 3;
    },
  });

export const useUploadPhotoMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ profileId, file }: { profileId: string; file: File }) =>
      createProfilePhoto(profileId, file),
    onSuccess: (_data, { profileId }) => {
      queryClient.invalidateQueries({
        queryKey: profilePhotoKeys.byId(profileId),
      });
    },
  });
};

export const useUpdatePhotoMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ profileId, file }: { profileId: string; file: File }) =>
      updateProfilePhoto(profileId, file),
    onSuccess: (_data, { profileId }) => {
      queryClient.invalidateQueries({
        queryKey: profilePhotoKeys.byId(profileId),
      });
    },
  });
};
