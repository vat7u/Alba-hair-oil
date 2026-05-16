import { useTranslations } from "next-intl";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  const t = useTranslations("Hero");

  return (
    <section className="relative w-full min-h-screen flex flex-col bg-black overflow-hidden">
      {/* Top padding for fixed navbar */}
      <div className="pt-20 flex-1 flex flex-col lg:flex-row items-stretch">

        {/* LEFT — Text content */}
        <div className="flex flex-col justify-center px-8 md:px-16 lg:px-20 py-16 lg:py-24 z-10 w-full lg:w-1/2 xl:w-[55%]">
          <span className="text-gold text-xs tracking-[0.3em] uppercase mb-6 font-semibold">
            {t("eyebrow")}
          </span>

          <h1 className="font-heading text-6xl md:text-7xl xl:text-8xl font-bold text-offwhite leading-[0.95] mb-6">
            ALBA<br />
            <span className="text-gold">Hair Oil</span>
          </h1>

          <p className="text-offwhite/70 text-lg md:text-xl max-w-md mb-10 leading-relaxed">
            {t("subheadline")}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button
              size="lg"
              className="bg-gold hover:bg-gold/90 text-black font-bold rounded-none px-8 py-6 text-base transition-all duration-300 hover:scale-105"
            >
              {t("cta")}
            </Button>
          </div>

          {/* Trust Signals */}
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-offwhite/50">
            <span>✓ {t("trust1")}</span>
            <span>✓ {t("trust2")}</span>
            <span>✓ {t("trust3")}</span>
            <span>✓ {t("trust4")}</span>
          </div>
        </div>

        {/* RIGHT — Bottle image, isolated on black */}
        <div className="relative w-full lg:w-1/2 xl:w-[45%] min-h-[50vh] lg:min-h-full flex-shrink-0">
          {/* Subtle vignette on left edge to blend with text column */}
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent z-10" />
          <Image
            src="/images/Hero bottle.png"
            alt="ALBA Hair Oil Bottle"
            fill
            className="object-cover object-center"
            priority
          />
        </div>

      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black to-transparent z-10" />
    </section>
  );
}
