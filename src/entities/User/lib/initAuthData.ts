import { onSessionExpired } from "@/shared/api/api";
import { refreshSession } from "@/shared/api/sessionApi";
import { tokenStorage } from "@/shared/lib/tokenStorage/tokenStorage";
import { performLogout } from "./performLogout";
import { useUserStore } from "../store/userStore";

let initialization: Promise<void> | null = null;

export const initAuthData = (): Promise<void> => {
  if (useUserStore.getState().isAuthInitialized) return Promise.resolve();

  initialization ??= initializeAuthData().finally(() => {
    initialization = null;
  });
  return initialization;
};

async function initializeAuthData(): Promise<void> {
  const { setAuthData, setIsAuthInitialized } = useUserStore.getState();

  onSessionExpired(() => performLogout("session-ended"));

  const refreshToken = tokenStorage.getRefresh();

  if (!refreshToken) {
    setIsAuthInitialized(true);
    return;
  }

  try {
    const data = await refreshSession();

    setAuthData({
      id: data.id,
      username: data.username,
    });
  } catch {
    performLogout("session-ended");
  } finally {
    setIsAuthInitialized(true);
  }
}
