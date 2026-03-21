import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createProfile, fetchProfile, updateProfile } from "./api.ts";
import { isProfileNotFoundError } from "../lib/isProfileNotFoundError.ts";
import type { Profile } from "../model/types/profile.ts";

export const profileKeys = {
  all: ["profile"] as const,
  byId: (profileId: string) => ["profile", profileId] as const,
};

export const useProfileQuery = (profileId: string) =>
  useQuery({
    queryKey: profileKeys.byId(profileId),
    queryFn: () => fetchProfile(profileId),
    enabled: Boolean(profileId),
    retry: (failureCount, error) => {
      if (isProfileNotFoundError(error)) return false;
      return failureCount < 3;
    },
  });

export const useCreateProfileMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: Profile) => createProfile(payload),
    onSuccess: (profile) => {
      queryClient.setQueryData(profileKeys.byId(profile.profileId), profile);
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
    },
  });
};
