import { $authApi } from "@/shared/api/api";
import type {
  RegisterByUsernameParams,
  RegisterResponse,
} from "../types/registerSchema.ts";

export const registerByUsername = async ({
  username,
  password,
  passwordConfirmation,
}: RegisterByUsernameParams): Promise<RegisterResponse> => {
  const { data } = await $authApi.post<RegisterResponse>("/auth/api/v1/auth/register", {
    username,
    password,
    passwordConfirmation,
  });

  return data;
};
