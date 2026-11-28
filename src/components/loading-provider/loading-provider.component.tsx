"use client";

import { createContext, useContext, useState } from "react";

import { LOADING_CONFIG } from "./loading-provider.config";
import type {
  LoadingContextValue,
  LoadingProviderProps,
} from "./loading-provider.types";

const LoadingContext = createContext<LoadingContextValue | null>(null);

export function LoadingProvider({ children }: LoadingProviderProps) {
  const [isLoading, setIsLoading] = useState<boolean>(
    LOADING_CONFIG.initialLoading,
  );

  return (
    <LoadingContext.Provider value={{ isLoading, setIsLoading }}>
      {children}
    </LoadingContext.Provider>
  );
}

export function useLoading(): LoadingContextValue {
  const context = useContext(LoadingContext);
  if (context === null) throw new Error(LOADING_CONFIG.missingProviderError);
  return context;
}
