import { useTranslations } from "next-intl";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export function SecondaryCTASection() {
  const t = useTranslations("SecondaryCTA");

  return (
    <section className="relative py-32 overflow-hidden">
      {/* Lifestyle result image as background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/Lifestyle result.png"
          alt="Healthy hair with ALBA"
          fill
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/80 to-black/30" />
      </div>

      <div className="relative z-10 container mx-auto px-6 max-w-4xl">
        <div className="max-w-xl">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-offwhite mb-6 leading-tight">
            {t("headline")}
          </h2>
          <p className="text-offwhite/80 text-lg mb-10 leading-relaxed">{t("copy")}</p>
          <Button
            size="lg"
            className="bg-gold hover:bg-gold/90 text-black font-bold rounded-none px-10 py-6 text-lg transition-all duration-300 hover:scale-105"
          >
            {t("cta")}
          </Button>
        </div>
      </div>
    </section>
  );
}
