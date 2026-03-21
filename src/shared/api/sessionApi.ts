import { $authApi } from "@/shared/api/api";
import { tokenStorage } from "@/shared/lib/tokenStorage/tokenStorage";

export type AuthResponse = {
  id: string;
  username: string;
  accessToken: string;
  refreshToken: string;
};

export const refreshSession = async (): Promise<AuthResponse> => {
  const refreshToken = tokenStorage.getRefresh();

  if (!refreshToken) {
    throw new Error("Refresh token отсутствует");
  }

  const { data } = await $authApi.post<AuthResponse>(
    "/auth/api/v1/auth/refresh",
    refreshToken,
    {
      headers: {
        "Content-Type": "text/plain",
      },
    },
  );

  tokenStorage.set({
    accessToken: data.accessToken,
    refreshToken: data.refreshToken,
  });

  return data;
};
