import { create } from "zustand";
import { devtools } from "zustand/middleware";

import type { User } from "../model/types/user";

type UserStore = {
  authData: User | null;
  isAuthInitialized: boolean;
  sessionEnded: boolean;

  setAuthData: (user: User) => void;
  clearAuthData: (sessionEnded: boolean) => void;
  setIsAuthInitialized: (value: boolean) => void;
};

const isDev = import.meta.env.DEV;

export const useUserStore = create<UserStore>()(
  devtools(
    (set) => ({
      authData: null,
      isAuthInitialized: false,
      sessionEnded: false,

      setAuthData: (user) => {
        set({ authData: user, sessionEnded: false }, false, "user/setAuthData");
      },

      clearAuthData: (sessionEnded) => {
        set({ authData: null, sessionEnded }, false, "user/clearAuthData");
      },

      setIsAuthInitialized: (value) => {
        set({ isAuthInitialized: value }, false, "user/setIsAuthInitialized");
      },
    }),
    {
      name: "user-store",
      enabled: isDev,
    },
  ),
);
