import { useCallback } from "react";
import { useNavigate } from "react-router-dom";

import { performLogout } from "@/entities/User";
import { getRouteAuth } from "@/shared/const/router";

export function useLogout() {
  const navigate = useNavigate();

  return useCallback(() => {
    performLogout();
    navigate(getRouteAuth(), { replace: true });
  }, [navigate]);
}
