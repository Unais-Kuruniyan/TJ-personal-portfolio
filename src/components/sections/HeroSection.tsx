"use client";

import { useCallback, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import RollingText from "@/components/animations/RollingText";
import HeroFluidCanvas from "@/components/animations/HeroFluidCanvas";
import { isMotionEnabled } from "@/lib/motion";
import { getOptimizedImageUrl } from "@/lib/media";
import type { PageSection, SiteSettings } from "@/types/cms";

export default function HeroSection({
  section,
  settings,
  children,
}: {
  section: PageSection;
  settings: SiteSettings;
  children?: React.ReactNode;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [fluidReady, setFluidReady] = useState(false);
  const handleFluidReady = useCallback(() => setFluidReady(true), []);
  const motionOn = isMotionEnabled(settings);
  const lines = (section.heading || "WE EVOLOVE\nBRANDS FORWARD").split("\n");
  const line1 = lines[0] || "";
  const line2 = lines[1] || "";
  const heroMediaUrl = getOptimizedImageUrl(section.media_url, {
    width: 1920,
    fallbackKey: "section:hero",
  });

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[85vh] lg:min-h-screen bg-[var(--canvas-black,#000000)] text-[#dbdbd7] flex flex-col justify-between overflow-hidden"
    >
      {/* Background Portrait + Interactive WebGL Fluid Distortion */}
      {heroMediaUrl && (
        <div className="absolute inset-0 z-0 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={heroMediaUrl}
            alt={section.heading || "Hero portrait"}
            loading="eager"
            className={`w-full h-full object-cover object-center transition-opacity duration-300 ${
              motionOn && fluidReady ? "opacity-0" : "opacity-80"
            }`}
          />
          <HeroFluidCanvas
            imageUrl={heroMediaUrl}
            containerRef={sectionRef}
            enabled={motionOn}
            onReady={handleFluidReady}
          />
          {motionOn && <div aria-hidden="true" className="hero-grain" />}
          <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/80 via-[#000000]/25 to-[#000000]/50" />
        </div>
      )}

      {/* Header slot */}
      <div className="relative z-20">{children}</div>

      {/* Hero Display Headline & Bottom CTA */}
      <div className="relative z-10 px-6 lg:px-[48px] pb-10 lg:pb-14 pt-12 flex flex-col justify-end flex-1">
        <div className="my-auto py-8">
          <h1 className="font-display font-semibold uppercase text-[var(--accent-lime,#d4ff00)] text-[clamp(4.1rem,13.2vw,11.875rem)] leading-[0.9em] tracking-[-0.07em]">
            <span className="block">{line1}</span>
            {line2 && <span className="block lg:pl-[16%]">{line2}</span>}
          </h1>
        </div>

        {section.cta_label && section.cta_href && (
          <div className="pt-4">
            <Link
              href={section.cta_href}
              className="inline-flex items-center gap-2 font-display text-[24px] lg:text-[28px] font-semibold leading-[1.1em] tracking-[-0.04em] uppercase text-[var(--accent-lime,#d4ff00)]"
            >
              <RollingText
                text={section.cta_label}
                enabled={isMotionEnabled(settings)}
              />
              <ArrowUpRight className="w-6 h-6 shrink-0" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
