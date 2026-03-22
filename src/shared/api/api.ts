import axios, { type AxiosError, type AxiosRequestConfig } from "axios";
import { queryClient } from "@/shared/api/queryClient.ts";
import { refreshSession } from "@/shared/api/sessionApi.ts";
import { API_URL } from "@/shared/config/env/env.ts";
import { tokenStorage } from "@/shared/lib/tokenStorage/tokenStorage.ts";

declare module "axios" {
  export interface AxiosRequestConfig {
    _retry?: boolean;
  }
}

export const $api = axios.create({
  baseURL: "http://10.165.8.60:5001",
});

export const $test = axios.create({
  baseURL: "http://10.165.8.60:5001",
});

export const $testaudio = axios.create({
  baseURL: "http://10.165.8.60:5001",
});

export const $authApi = axios.create({
  baseURL: API_URL,
});

const isPublicEndpoint = (url: string) => {
  const u = url.startsWith("/") ? url : `/${url}`;

  return (
    u.endsWith("/auth/login") ||
    u.endsWith("/auth/register") ||
    u.endsWith("/auth/refresh") ||
    u.endsWith("/auth/google")
  );
};

const isRefreshEndpoint = (url: string) => {
  const u = url.startsWith("/") ? url : `/${url}`;
  return u.endsWith("/auth/refresh");
};

type VoidHandler = () => void;

let _onSessionExpired: VoidHandler | null = null;
let _onForbidden: VoidHandler | null = null;

export function onSessionExpired(handler: VoidHandler) {
  _onSessionExpired = handler;
}

export function onForbidden(handler: VoidHandler) {
  _onForbidden = handler;
}

function forceLogout() {
  if (_onSessionExpired) {
    _onSessionExpired();
  } else {
    tokenStorage.clear();
    queryClient.clear();
  }
}

$api.interceptors.request.use((config) => {
  const url = String(config.url ?? "");

  if (!isPublicEndpoint(url)) {
    const access = tokenStorage.getAccess();
    if (access) {
      config.headers = config.headers ?? {};
      config.headers.Authorization = `Bearer ${access}`;
    }
  }

  return config;
});

let refreshPromise: Promise<void> | null = null;

$api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as AxiosRequestConfig | undefined;
    if (!originalRequest) return Promise.reject(error);

    const url = String(originalRequest.url ?? "");

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !isRefreshEndpoint(url)
    ) {
      originalRequest._retry = true;

      try {
        if (!refreshPromise) {
          refreshPromise = refreshSession()
            .then(() => undefined)
            .finally(() => {
              refreshPromise = null;
            });
        }

        await refreshPromise;

        const newAccess = tokenStorage.getAccess();
        if (newAccess) {
          originalRequest.headers = originalRequest.headers ?? {};
          originalRequest.headers.Authorization = `Bearer ${newAccess}`;
        }

        return $api(originalRequest);
      } catch (_e) {
        forceLogout();
        return Promise.reject(error);
      }
    }

    if (error.response?.status === 403) {
      _onForbidden?.();
    }

    return Promise.reject(error);
  },
);
