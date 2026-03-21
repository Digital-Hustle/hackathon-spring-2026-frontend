import { useMutation } from "@tanstack/react-query";

import { useUserStore } from "@/entities/User";
import { $authApi } from "@/shared/api/api";
import type { AuthResponse } from "@/shared/api/sessionApi";
import { tokenStorage } from "@/shared/lib/tokenStorage/tokenStorage";
import { registerByUsername } from "../services/registerByUsername";
import type { RegisterByUsernameParams } from "../types/registerSchema";

async function registerAndLogin(values: RegisterByUsernameParams): Promise<AuthResponse> {
  await registerByUsername(values);

  const { data } = await $authApi.post<AuthResponse>("/auth/api/v1/auth/login", {
    username: values.username,
    password: values.password,
  });

  tokenStorage.set({
    accessToken: data.accessToken,
    refreshToken: data.refreshToken,
  });

  return data;
}

export const useRegisterMutation = () => {
  const setAuthData = useUserStore((state) => state.setAuthData);

  return useMutation<AuthResponse, Error, RegisterByUsernameParams>({
    mutationFn: registerAndLogin,
    onSuccess: (data) => {
      setAuthData({
        id: data.id,
        username: data.username,
      });
    },
  });
};
