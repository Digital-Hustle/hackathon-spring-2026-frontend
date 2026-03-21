import { $authApi } from "@/shared/api/api";
import type { AuthResponse } from "@/shared/api/sessionApi";
import type { LoginByUsernameParams } from "../types/loginSchema.ts";

export const loginByUsername = async ({
  username,
  password,
}: LoginByUsernameParams): Promise<AuthResponse> => {
  const { data } = await $authApi.post<AuthResponse>("/auth/api/v1/auth/login", {
    username,
    password,
  });

  return data;
};
