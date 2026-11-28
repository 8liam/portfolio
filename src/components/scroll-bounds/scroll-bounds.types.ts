import type { ReactNode } from "react";

export type ScrollBoundsProps = {
  children: ReactNode;
  onScroll?: (scrollTop: number) => void;
  lockScroll?: boolean;
};
