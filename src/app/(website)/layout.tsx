import { Suspense } from "react";
import { connection } from "next/server";
import SmoothScroll from "@/components/animations/SmoothScroll";
import PageLoader from "@/components/animations/PageLoader";
import PageTransition from "@/components/animations/PageTransition";
import { isMotionEnabled } from "@/lib/motion";
import { getSiteSettings } from "@/lib/services/public-data";

async function WebsiteThemeWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  await connection();
  const settings = await getSiteSettings();
  const motionOn = isMotionEnabled(settings);

  return (
    <div
      style={
        {
          "--canvas-dark": settings.color_canvas_dark,
          "--surface-charcoal": settings.color_surface_charcoal,
          "--surface-light": settings.color_surface_light,
          "--accent-lime": settings.color_accent_lime,
          "--border-muted": settings.color_border_muted,
        } as React.CSSProperties
      }
      className="min-h-screen flex flex-col"
    >
      {motionOn && <PageLoader durationMs={settings.hero_reveal_duration_ms} />}
      {motionOn && <PageTransition />}
      <SmoothScroll enabled={motionOn} />
      {children}
    </div>
  );
}

export default function WebsiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#0f0f0f] text-[#dbdbd7] flex items-center justify-center font-display text-xl uppercase tracking-widest">
          Loading...
        </div>
      }
    >
      <WebsiteThemeWrapper>{children}</WebsiteThemeWrapper>
    </Suspense>
  );
}
