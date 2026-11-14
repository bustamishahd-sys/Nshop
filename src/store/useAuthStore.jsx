
import { create } from "zustand";

export const useAuthStore = create((set) => ({
  token: localStorage.getItem("token"),
  userName: localStorage.getItem("userName"),

  login: (newToken, name) => {
    localStorage.setItem("token", newToken);
    localStorage.setItem("userName", name ?? "");

    set({
      token: newToken,
      userName: name ?? "",
    });
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userName");

    set({
      token: null,
      userName: null,
    });
  },
}));
