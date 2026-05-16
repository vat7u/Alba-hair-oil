import { useTranslations } from "next-intl";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export function ValueStackSection() {
  const t = useTranslations("Value");

  const tiers = [
    { title: t("t1_title"), desc: t("t1_desc") },
    { title: t("t2_title"), desc: t("t2_desc") },
    { title: t("t3_title"), desc: t("t3_desc") },
    { title: t("t4_title"), desc: t("t4_desc") },
  ];

  return (
    <section className="py-24 bg-[#0A0A0A] relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-gold">
            {t("sectionLabel")}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Ingredients Flat Lay Image */}
          <div className="relative w-full aspect-square md:aspect-[4/3] lg:aspect-square">
            <Image
              src="/images/Ingredients flat lay.png"
              alt="ALBA Hair Oil Ingredients"
              fill
              className="object-cover border border-gold/20"
            />
          </div>

          {/* Value Tiers */}
          <div className="flex flex-col justify-center space-y-10">
            <div className="space-y-8">
              {tiers.map((tier, idx) => (
                <div key={idx} className="border-b border-white/10 pb-6 last:border-0">
                  <h3 className="font-heading text-xl md:text-2xl font-semibold text-offwhite mb-2">
                    {tier.title}
                  </h3>
                  <p className="text-offwhite/70">{tier.desc}</p>
                </div>
              ))}
            </div>

            <div className="bg-[#111] p-8 border border-gold/30 space-y-6 mt-8">
              <p className="text-xl text-offwhite font-heading italic text-center">
                "{t("framing")}"
              </p>
              
              <div className="space-y-4 text-center">
                <div className="text-lg text-offwhite">{t("price1")}</div>
                <div className="text-lg text-gold font-bold">{t("price2")}</div>
                <div className="text-sm text-offwhite/50">{t("payment")}</div>
              </div>

              <div className="flex justify-center">
                <Button size="lg" className="w-full sm:w-auto bg-gold hover:bg-gold/90 text-black font-semibold rounded-none px-8 py-6">
                  {t("cta")}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
