import { createContext, useContext, useState } from "react";

const AppStateContext = createContext({});

type AppStateContextType = {
  state: Record<string, any>;
  setState: (state: Record<string, any>) => void;
};

type AppStateProviderProps = {
  children: React.ReactNode;
};

export function AppStateProvider({ children }: AppStateProviderProps) {
  const [state, setState] = useState({});

  return (
    <AppStateContext.Provider value={{ state, setState }}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  return useContext(AppStateContext) as AppStateContextType;
}
