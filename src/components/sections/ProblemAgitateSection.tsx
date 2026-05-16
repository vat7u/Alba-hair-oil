import { useTranslations } from "next-intl";

export function ProblemAgitateSection() {
  const t = useTranslations("Problem");

  return (
    <section className="py-24 bg-black relative">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="mb-16 border-l-4 border-gold pl-6">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-gold">
            {t("sectionLabel")}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Problem 1 */}
          <div className="space-y-4">
            <div className="text-gold text-2xl font-serif">01</div>
            <h3 className="font-heading text-2xl font-semibold text-offwhite">{t("p1_title")}</h3>
            <p className="text-offwhite/70 leading-relaxed">{t("p1_desc")}</p>
          </div>

          {/* Problem 2 */}
          <div className="space-y-4">
            <div className="text-gold text-2xl font-serif">02</div>
            <h3 className="font-heading text-2xl font-semibold text-offwhite">{t("p2_title")}</h3>
            <p className="text-offwhite/70 leading-relaxed">{t("p2_desc")}</p>
          </div>

          {/* Problem 3 */}
          <div className="space-y-4">
            <div className="text-gold text-2xl font-serif">03</div>
            <h3 className="font-heading text-2xl font-semibold text-offwhite">{t("p3_title")}</h3>
            <p className="text-offwhite/70 leading-relaxed">{t("p3_desc")}</p>
          </div>
        </div>

        <div className="mt-20 text-center max-w-3xl mx-auto">
          <p className="text-2xl md:text-3xl font-heading text-gold italic leading-relaxed">
            "{t("transition")}"
          </p>
        </div>
      </div>
    </section>
  );
}
