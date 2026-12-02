"use client";

import { ArrowDown } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { ArchiveFooter } from "@/src/components/archive-footer/archive-footer.component";
import { ArchiveJourney } from "@/src/components/archive-journey/archive-journey.component";
import { ArchiveProjects } from "@/src/components/archive-projects/archive-projects.component";
import { ArchiveSkills } from "@/src/components/archive-skills/archive-skills.component";
import { ArchiveTechnologies } from "@/src/components/archive-technologies/archive-technologies.component";
import { HeroScene } from "@/src/components/hero-scene/hero-scene.component";
import {
  LoadingProvider,
  useLoading,
} from "@/src/components/loading-provider/loading-provider.component";
import { ScrollBounds } from "@/src/components/scroll-bounds/scroll-bounds.component";

import { ARCHIVE_HOME_CONFIG as config } from "./archive-home.config";

function HomeContent() {
  const { isLoading } = useLoading();
  const [scrolled, setScrolled] = useState(false);

  const handleScroll = (scrollPosition: number) => {
    setScrolled(scrollPosition > window.innerHeight);
  };

  return (
    <ScrollBounds onScroll={handleScroll} lockScroll={isLoading}>
      <div
        className={`z-50 grid grid-cols-2 w-screen px-4 py-2 fixed transition-all duration-0 ${scrolled ? "bg-white/50 backdrop-blur-md border-b" : ""}`}
      >
        <div className="gap-2 flex font-medium text-sm lg:text-md">
          <span className="hover:tracking-wider duration-300">
            {config.brand}
          </span>
          {config.nav.map((item) => (
            <span key={item.href} className="contents">
              <span className="pointer-events-none">{config.separator}</span>
              <Link
                className="hover:tracking-wider duration-300"
                href={item.href}
              >
                {item.label}
              </Link>
            </span>
          ))}
        </div>
        <div className="text-right text-sm lg:text-md">
          <Link
            className="hover:tracking-wider duration-300"
            href={config.contact.href}
          >
            {config.contact.label}
          </Link>
        </div>
      </div>
      <div className="h-[40vh] absolute inset-0 text-center flex flex-col justify-center items-center">
        <h1 className="md:text-7xl text-5xl font-bold font-sans z-10 text-black uppercase tracking-tight">
          {config.title}
        </h1>
        <span id="software-title" className="z-10 font-pixel-circle font-bold">
          {config.subtitle}
        </span>
      </div>
      <div className="absolute inset-0 text-center flex flex-col items-center justify-end pb-24 h-[100vh] ">
        <div className=" md:hidden z-10 bg-black/1 backdrop-blur-xs rounded-2xl px-6 py-1 text-center flex flex-col items-center justify-center">
          <a href={config.aboutHref}>
            <ArrowDown className="z-10" />
          </a>
        </div>
      </div>
      <HeroScene />
      <ArchiveSkills />
      <ArchiveTechnologies />
      <ArchiveJourney />
      <ArchiveProjects />
      <ArchiveFooter />
    </ScrollBounds>
  );
}

export function ArchiveHome() {
  // the archive keeps the light theme; the body is dark for the new home
  return (
    <div className="bg-white text-black min-h-screen">
      <LoadingProvider>
        <HomeContent />
      </LoadingProvider>
    </div>
  );
}
