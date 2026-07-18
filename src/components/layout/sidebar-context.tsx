"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

const STORAGE_KEY = "giax:sidebar-collapsed";

interface SidebarContextValue {
  collapsed: boolean;
  toggle: () => void;
}

const SidebarContext = createContext<SidebarContextValue>({
  collapsed: false,
  toggle: () => {},
});

/** Wrap the app shell in this to share collapse state between Sidebar and AppChrome. */
export function SidebarProvider({ children }: { children: ReactNode }) {
  // Initialise from localStorage so the layout doesn't jump on reload.
  const [collapsed, setCollapsed] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    try {
      return localStorage.getItem(STORAGE_KEY) === "true";
    } catch {
      return false;
    }
  });

  // Sync the --sidebar-current-width CSS var on <html> so .main-offset picks it up.
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty(
      "--sidebar-current-width",
      collapsed ? "var(--sidebar-collapsed, 72px)" : "var(--sidebar-width, 260px)"
    );
  }, [collapsed]);

  const toggle = useCallback(() => {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(STORAGE_KEY, String(next));
      } catch {
        // Private browsing / storage full — silently ignore.
      }
      return next;
    });
  }, []);

  return (
    <SidebarContext.Provider value={{ collapsed, toggle }}>
      {children}
    </SidebarContext.Provider>
  );
}

export function useSidebar() {
  return useContext(SidebarContext);
}
