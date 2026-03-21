import { onSessionExpired } from "@/shared/api/api";
import { refreshSession } from "@/shared/api/sessionApi";
import { tokenStorage } from "@/shared/lib/tokenStorage/tokenStorage";
import { performLogout } from "./performLogout";
import { useUserStore } from "../store/userStore";

export const initAuthData = async (): Promise<void> => {
  const { setAuthData, setIsAuthInitialized } = useUserStore.getState();

  onSessionExpired(performLogout);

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
    performLogout();
  } finally {
    setIsAuthInitialized(true);
  }
};
