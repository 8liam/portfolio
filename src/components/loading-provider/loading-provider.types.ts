import type { ReactNode } from "react";

export type LoadingContextValue = {
  isLoading: boolean;
  setIsLoading: (value: boolean) => void;
};

export type LoadingProviderProps = {
  children: ReactNode;
};
