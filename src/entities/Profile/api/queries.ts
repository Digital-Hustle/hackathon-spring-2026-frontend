import { useQuery } from "@tanstack/react-query";
import { fetchProfile } from "./api";
import { isProfileNotFoundError } from "../lib/isProfileNotFoundError";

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
