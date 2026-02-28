"use client";
import { create } from "zustand";
import { api } from "@/lib/api";

interface AuthUser {
  id: string;
  name: string;
  email: string;
}

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  isLoading: boolean;
  actions: {
    login: (email: string, password: string) => Promise<void>;
    register: (name: string, email: string, password: string) => Promise<void>;
    logout: () => void;
    initFromStorage: () => Promise<void>;
  };
}

export const useAuthStore = create<AuthState>()((set) => ({
  user: null,
  token: null,
  isLoading: true,

  actions: {
    login: async (email, password) => {
      const data = await api.post<{ token: string; user: AuthUser }>(
        "/auth/login",
        { email, password }
      );
      localStorage.setItem("auth_token", data.token);
      set({ user: data.user, token: data.token });
    },

    register: async (name, email, password) => {
      const data = await api.post<{ token: string; user: AuthUser }>(
        "/auth/register",
        { name, email, password }
      );
      localStorage.setItem("auth_token", data.token);
      set({ user: data.user, token: data.token });
    },

    logout: () => {
      localStorage.removeItem("auth_token");
      set({ user: null, token: null });
    },

    initFromStorage: async () => {
      const token = localStorage.getItem("auth_token");
      if (!token) {
        set({ isLoading: false });
        return;
      }
      try {
        const data = await api.get<{ user: AuthUser }>("/auth/me");
        set({ user: data.user, token, isLoading: false });
      } catch {
        localStorage.removeItem("auth_token");
        set({ user: null, token: null, isLoading: false });
      }
    },
  },
}));
