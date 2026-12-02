"use client";

import Image from "next/image";
import { useRef, type CSSProperties } from "react";

import { StaggeredText } from "@/src/components/staggered-text/staggered-text.component";
import { languagesData } from "@/src/lib/archive/archive-data";

import { ARCHIVE_TECHNOLOGIES_CONFIG as config } from "./archive-technologies.config";

const scrollerStyle = {
  "--scroll-speed": `${config.scrollSpeedSeconds}s`,
} as CSSProperties;

export function ArchiveTechnologies() {
  const { languages } = languagesData;
  const scrollerRef = useRef<HTMLUListElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = () => {
    timeoutRef.current = setTimeout(() => {
      scrollerRef.current?.classList.add(config.pausedClass);
    }, config.pauseDelayMs);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    scrollerRef.current?.classList.remove(config.pausedClass);
  };

  return (
    <section className="border-[#1C1C21] border-t">
      <div className="border-b border-[#1C1C21]">
        <h2 className="p-4 text-3xl font-bold flex font-pixel-circle items-center border-[#1C1C21] uppercase">
          <StaggeredText>{languagesData.title}</StaggeredText>
        </h2>
      </div>
      <div className="bg-white">
        <div
          className="scroller-container overflow-hidden"
          style={scrollerStyle}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <ul
            ref={scrollerRef}
            className="scroller-inner flex will-change-transform animate-scroll list-none p-0 m-0"
          >
            {languages.map((language) => (
              <li
                key={language.id}
                className="flex-shrink-0 border-r border-b transition-colors duration-200 w-[250px]"
              >
                <Image
                  src={language.logo}
                  width={config.logo.width}
                  height={config.logo.height}
                  alt={language.logoAlt}
                  title={language.name}
                  loading="lazy"
                  className="w-full h-full object-contain hover:scale-105 transition-all duration-300 select-none grayscale-0 hover:grayscale-100"
                />
              </li>
            ))}
            {languages.map((language) => (
              <li
                key={`${config.duplicateKeyPrefix}${language.id}`}
                className="flex-shrink-0 border-r border-b transition-colors duration-200 w-[250px]"
                aria-hidden="true"
              >
                <Image
                  src={language.logo}
                  width={config.logo.width}
                  height={config.logo.height}
                  alt={language.logoAlt}
                  title={language.name}
                  loading="lazy"
                  className="w-full h-full object-contain hover:scale-105 transition-all duration-300 select-none"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
