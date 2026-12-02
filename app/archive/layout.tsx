import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  GeistPixelCircle,
  GeistPixelGrid,
  GeistPixelLine,
  GeistPixelSquare,
  GeistPixelTriangle,
} from "geist/font/pixel";

import { ARCHIVE_LAYOUT_CONFIG as config } from "@/src/lib/archive/archive-layout.config";

export const metadata: Metadata = config.metadata;

const fontClasses = [
  GeistPixelSquare,
  GeistPixelCircle,
  GeistPixelGrid,
  GeistPixelLine,
  GeistPixelTriangle,
]
  .map((font) => font.variable)
  .join(" ");

export default function ArchiveLayout({ children }: { children: ReactNode }) {
  return <div className={fontClasses}>{children}</div>;
}
