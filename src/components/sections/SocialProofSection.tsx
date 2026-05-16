import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

export function SocialProofSection() {
  const t = useTranslations("SocialProof");

  return (
    <section className="py-24 bg-[#0D0D0D] border-y border-white/5">
      <div className="container mx-auto px-6 max-w-5xl text-center">
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-gold mb-16">
          {t("sectionLabel")}
        </h2>

        {/* Placeholder cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="border border-white/10 p-8 flex flex-col items-center justify-center gap-4 aspect-square md:aspect-auto min-h-[200px]"
            >
              <div className="text-gold text-4xl font-heading opacity-30">★★★★★</div>
              <p className="text-offwhite/30 text-sm italic">Review coming soon…</p>
            </div>
          ))}
        </div>

        <p className="text-lg text-offwhite/70 max-w-xl mx-auto mb-8 leading-relaxed">
          {t("placeholder")}
        </p>

        <Button
          size="lg"
          variant="outline"
          className="border-gold text-gold hover:bg-gold hover:text-black rounded-none px-8 py-6 transition-all duration-300"
        >
          {t("cta")}
        </Button>
      </div>
    </section>
  );
}
