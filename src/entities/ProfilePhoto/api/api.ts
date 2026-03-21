import { $api } from "@/shared/api/api";
import type {
  ProfilePhoto,
  ProfilePhotoUploadResponse,
} from "../model/types/profilePhoto";

export const getProfilePhoto = async (profileId: string): Promise<ProfilePhoto> => {
  const { data } = await $api.get<ProfilePhoto>(
    `/profile/api/v1/profile/${profileId}/photo`,
  );
  return data;
};

export const createProfilePhoto = async (
  profileId: string,
  file: File,
): Promise<ProfilePhotoUploadResponse> => {
  const formData = new FormData();
  formData.append("photo", file);

  const { data } = await $api.post<ProfilePhotoUploadResponse>(
    `/profile/api/v1/profile/${profileId}/photo`,
    formData,
  );
  return data;
};

export const updateProfilePhoto = async (
  profileId: string,
  file: File,
): Promise<ProfilePhotoUploadResponse> => {
  const formData = new FormData();
  formData.append("photo", file);

  const { data } = await $api.put<ProfilePhotoUploadResponse>(
    `/profile/api/v1/profile/${profileId}/photo`,
    formData,
  );
  return data;
};
