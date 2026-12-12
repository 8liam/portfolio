"use client";

import { Copy } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { ArchiveContributions } from "@/src/components/archive-contributions/archive-contributions.component";

import { ARCHIVE_SKILLS_CONFIG as config } from "./archive-skills.config";

const [firstCard, ...otherCards] = config.cards;
const CARD_CLASSES = [
  " bg-white lg:border-r border-b border-[#1C1C21]  p-4 space-y-1 ",
  " bg-white border-b lg:border-r border-[#1C1C21] p-4 space-y-1",
] as const;

export function ArchiveSkills() {
  const [showTooltip, setShowTooltip] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(config.email);
      setShowTooltip(true);
      setTimeout(() => setShowTooltip(false), config.tooltipMs);
    } catch (error) {
      console.error(config.copyErrorLabel, error);
    }
  };

  return (
    <section className="border-t border-[#1C1C21]" id={config.sectionId}>
      <div className="grid grid-cols-1 lg:grid-cols-3 lg:grid-rows-2 ">
        <div className=" bg-white lg:border-r border-b lg:border-b-0 border-[#1C1C21]  p-4 row-span-1 lg:row-span-2 space-y-1">
          <Image
            src={firstCard.image}
            width={config.image.width}
            height={config.image.height}
            sizes={config.imageSizes}
            alt={firstCard.alt}
            className="w-full object-contain select-none"
          />
          <h4 className="font-pixel-circle font-semibold text-lg">
            {firstCard.title}
          </h4>
          <p className="font-sans">{firstCard.body}</p>
          <div className="py-4">
            <div className="relative">
              <button
                onClick={copyEmail}
                className="border border-[#1C1C21] w-full py-2 cursor-pointer flex flex-row justify-center items-center gap-4 font-mono hover:bg-gray-50 transition-colors"
              >
                {config.email}
                <Copy width={16} height={16} />
              </button>
              {showTooltip && (
                <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-black text-white px-2 py-1 rounded text-sm whitespace-nowrap">
                  {config.copiedLabel}
                </div>
              )}
            </div>
          </div>
        </div>

        {otherCards.map((card, index) => (
          <div key={card.title} className={CARD_CLASSES[index]}>
            <Image
              src={card.image}
              width={config.image.width}
              height={config.image.height}
              sizes={config.imageSizes}
              alt={card.alt}
              className="w-full object-contain select-none"
            />
            <h4 className="font-pixel-circle font-semibold text-lg">
              {card.title}
            </h4>
            <p className="font-sans">{card.body}</p>
          </div>
        ))}
        <div className=" bg-white  border-[#1C1C21]   lg:col-span-2 space-y-1">
          <ArchiveContributions weeks={config.contributionWeeks} />
        </div>
      </div>
    </section>
  );
}
