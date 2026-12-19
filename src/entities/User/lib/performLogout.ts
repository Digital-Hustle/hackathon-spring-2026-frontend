import { queryClient } from "@/shared/api/queryClient";
import { tokenStorage } from "@/shared/lib/tokenStorage/tokenStorage";
import { useUserStore } from "../store/userStore";

/**
 * Single source of truth for session teardown.
 *
 * Every logout path (user-initiated, expired session, failed refresh)
 * MUST go through this function so that all side-effects stay in sync.
 */
export function performLogout(reason: "manual" | "session-ended" = "manual"): void {
  tokenStorage.clear();
  queryClient.clear();
  useUserStore.getState().clearAuthData(reason === "session-ended");
}
