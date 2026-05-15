"use client";

import { HeroScrub } from "@/components/ui/hero-scrub";

export function LongitudeHero() {
  return (
    <HeroScrub
      frameCount={60}
      frameUrl={(i) =>
        `/frames/${String(i + 1).padStart(4, "0")}.webp`
      }
      titleTop="Longitude"
      titleBottom="Seven"
      accentHex="#0e1b36"
      bgClassName="bg-[#0a1428]"
    />
  );
}
