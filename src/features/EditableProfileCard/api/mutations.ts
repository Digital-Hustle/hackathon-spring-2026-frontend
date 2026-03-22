import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { createProfile, updateProfile, profileKeys } from "@/entities/Profile";
import type { Profile } from "@/entities/Profile";

export const useCreateProfileMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: Profile) => createProfile(payload),
    onSuccess: (profile) => {
      queryClient.setQueryData(profileKeys.byId(profile.profileId), profile);
    },
    onError: () => {
      toast.error("Не удалось создать профиль");
    },
  });
};

export const useUpdateProfileMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: Profile) => updateProfile(payload),
    onMutate: async (optimisticProfile) => {
      await queryClient.cancelQueries({
        queryKey: profileKeys.byId(optimisticProfile.profileId),
      });

      const previous = queryClient.getQueryData<Profile>(
        profileKeys.byId(optimisticProfile.profileId),
      );

      queryClient.setQueryData(
        profileKeys.byId(optimisticProfile.profileId),
        optimisticProfile,
      );

      return { previous };
    },
    onSuccess: (serverProfile) => {
      queryClient.setQueryData(profileKeys.byId(serverProfile.profileId), serverProfile);
    },
    onError: (_err, optimisticProfile, context) => {
      if (context?.previous) {
        queryClient.setQueryData(
          profileKeys.byId(optimisticProfile.profileId),
          context.previous,
        );
      }
      toast.error("Не удалось обновить профиль");
    },
  });
};
