import { useMutation } from "@tanstack/react-query";

import { useUserStore } from "@/entities/User";
import { tokenStorage } from "@/shared/lib/tokenStorage/tokenStorage";
import { loginByUsername } from "../services/loginByUsername";

export const useLoginMutation = () => {
  const setAuthData = useUserStore((state) => state.setAuthData);

  return useMutation({
    mutationFn: loginByUsername,
    onSuccess: (data) => {
      tokenStorage.set({
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
      });

      setAuthData({
        id: data.id,
        username: data.username,
      });
    },
  });
};
