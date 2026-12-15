"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";
import { EASE_OUT_EXPO, isMotionEnabled } from "@/lib/motion";
import type { PageSection, SiteSettings, TestimonialItem } from "@/types/cms";

export default function TestimonialsSection({
  section,
  testimonials,
  settings,
}: {
  section?: PageSection;
  testimonials: TestimonialItem[];
  settings: SiteSettings;
}) {
  const [index, setIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const animate = isMotionEnabled(settings) && !prefersReduced;

  if (testimonials.length === 0) return null;

  const current = testimonials[index % testimonials.length];

  function prev() {
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  }

  function next() {
    setIndex((i) => (i + 1) % testimonials.length);
  }

  return (
    <section className="bg-[var(--surface-light,#dbdbd7)] text-[var(--canvas-dark,#0f0f0f)] px-6 lg:px-[48px] py-20 lg:py-32">
      <div>
        {section?.eyebrow && <Eyebrow label={section.eyebrow} className="mb-4" />}
        <h2 className="font-display font-semibold uppercase text-[clamp(3.4rem,12.5vw,11.25rem)] leading-[1em] tracking-[-0.06em] mb-14 lg:mb-20">
          {section?.heading || "GOOD WORDS FROM MY CLIENTS"}
        </h2>
      </div>

      <div className="border-t border-[var(--border-muted,#5c5c5c)] pt-10 lg:pt-14">
        <div className="min-h-[280px] lg:min-h-[300px] flex flex-col justify-between gap-10">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.id}
              initial={animate ? { opacity: 0 } : false}
              animate={{ opacity: 1 }}
              exit={animate ? { opacity: 0 } : undefined}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="flex flex-col justify-between gap-10"
            >
              <div className="space-y-6 max-w-4xl">
                <h3 className="font-display text-[28px] lg:text-[40px] font-semibold uppercase leading-[1.05em] tracking-[-0.04em]">
                  {current.headline}
                </h3>
                <p className="font-body text-[20px] lg:text-[32px] font-medium leading-[1.28em] tracking-[-0.02em]">
                  &ldquo;{current.quote}&rdquo;
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pt-6">
                {/* Author */}
                <div className="flex items-center gap-4">
                  {current.avatar_url && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={current.avatar_url}
                      alt={current.client_name}
                      className="w-14 h-14 rounded-full object-cover grayscale shrink-0"
                    />
                  )}
                  <div>
                    <p className="font-display text-[22px] font-semibold uppercase leading-[1.1em] tracking-[-0.04em]">
                      {current.client_name}
                    </p>
                    <p className="font-display text-[14px] lg:text-[16px] uppercase text-[#0f0f0f]/70 mt-0.5">
                      {current.designation}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Square Arrow Buttons */}
          <div className="flex items-center gap-3 self-end -mt-18 sm:-mt-22 relative z-10">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-12 h-12 bg-[var(--canvas-dark,#0f0f0f)] text-[var(--surface-light,#dbdbd7)] flex items-center justify-center rounded-none hover:bg-[#2b2b2b] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="w-12 h-12 bg-[var(--canvas-dark,#0f0f0f)] text-[var(--surface-light,#dbdbd7)] flex items-center justify-center rounded-none hover:bg-[#2b2b2b] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
