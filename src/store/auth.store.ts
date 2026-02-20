import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Role } from "@/types/auth.types";

interface AuthState {
  isAuthenticated: boolean;
  userId: string | null;
  username: string | null;
  role: Role | null;
  login: (userId: string, username: string, role: Role) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      userId: null,
      username: null,
      role: null,

      login: (userId, username, role) =>
        set({
          isAuthenticated: true,
          userId,
          username,
          role,
        }),

      logout: () =>
        set({
          isAuthenticated: false,
          userId: null,
          username: null,
          role: null,
        }),
    }),
    {
      name: "financebro-auth", // localStorage key
    }
  )
);