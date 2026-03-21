import { $api } from "@/shared/api/api";
import type { Profile } from "../model/types/profile.ts";

export const createProfile = async (payload: Profile): Promise<Profile> => {
  const { data } = await $api.post<Profile>("/profile/api/v1/profile", payload);
  return data;
};

export const fetchProfile = async (profileId: string): Promise<Profile> => {
  const { data } = await $api.get<Profile>(`/profile/api/v1/profile/${profileId}`);
  return data;
};

export const updateProfile = async (payload: Profile): Promise<Profile> => {
  const { data } = await $api.put<Profile>(
    `/profile/api/v1/profile/${payload.profileId}`,
    payload,
  );

  return data;
};
