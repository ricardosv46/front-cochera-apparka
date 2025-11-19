import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { vehiculosService } from "../services/vehiculosService";

interface AuthState {
  isAuthenticated: boolean;
  user: string | null;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,
      login: async (username: string, password: string) => {
        try {
          const response = await vehiculosService.login({ username, password });
          if (response.state && response.user) {
            set({ isAuthenticated: true, user: response.user });
            return true;
          }
          return false;
        } catch {
          return false;
        }
      },
      logout: () => {
        set({ isAuthenticated: false, user: null });
      },
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
