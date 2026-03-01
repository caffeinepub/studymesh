import { type ReactNode, createContext, useContext } from "react";
import { useAppStore } from "../hooks/useAppStore";

type AppStoreReturn = ReturnType<typeof useAppStore>;

const AppContext = createContext<AppStoreReturn | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const store = useAppStore();
  return <AppContext.Provider value={store}>{children}</AppContext.Provider>;
}

export function useApp(): AppStoreReturn {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
