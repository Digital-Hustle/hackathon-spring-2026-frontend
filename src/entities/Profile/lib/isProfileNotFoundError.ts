import { isAxiosError } from "axios";

interface ProfileApiError {
  status: number;
  error: string;
  message: string;
  path: string;
  timestamp: string;
}

export function isProfileNotFoundError(error: unknown): boolean {
  if (!isAxiosError<ProfileApiError>(error)) return false;

  const data = error.response?.data;

  return error.response?.status === 404 && data?.message === "Profile not found";
}
