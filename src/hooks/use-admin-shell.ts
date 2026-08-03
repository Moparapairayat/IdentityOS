"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

type AdminShellState = {
  isSidebarCollapsed: boolean;
  isMobileNavigationOpen: boolean;
  isCommandPaletteOpen: boolean;
  setSidebarCollapsed: (isSidebarCollapsed: boolean) => void;
  setMobileNavigationOpen: (isMobileNavigationOpen: boolean) => void;
  setCommandPaletteOpen: (isCommandPaletteOpen: boolean) => void;
};

export const useAdminShell = create<AdminShellState>()(
  persist(
    (set) => ({
      isSidebarCollapsed: false,
      isMobileNavigationOpen: false,
      isCommandPaletteOpen: false,
      setSidebarCollapsed: (isSidebarCollapsed) => set({ isSidebarCollapsed }),
      setMobileNavigationOpen: (isMobileNavigationOpen) =>
        set({ isMobileNavigationOpen }),
      setCommandPaletteOpen: (isCommandPaletteOpen) => set({ isCommandPaletteOpen }),
    }),
    {
      name: "identityos-admin-shell",
      partialize: (state) => ({ isSidebarCollapsed: state.isSidebarCollapsed }),
    },
  ),
);
