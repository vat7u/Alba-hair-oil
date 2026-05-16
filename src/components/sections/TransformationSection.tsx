import { useTranslations } from "next-intl";
import Image from "next/image";

export function TransformationSection() {
  const t = useTranslations("Transformation");

  const stages = [
    { title: t("s1_title"), time: t("s1_time"), desc: t("s1_desc") },
    { title: t("s2_title"), time: t("s2_time"), desc: t("s2_desc") },
    { title: t("s3_title"), time: t("s3_time"), desc: t("s3_desc") },
    { title: t("s4_title"), time: t("s4_time"), desc: t("s4_desc") },
  ];

  const steps = [
    t("step1"),
    t("step2"),
    t("step3"),
    t("step4"),
    t("step5"),
  ];

  return (
    <section className="py-24 bg-black">
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Section Header */}
        <div className="mb-20 text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-gold">
            {t("sectionLabel")}
          </h2>
        </div>

        {/* Before / After */}
        <div className="relative w-full aspect-[16/7] mb-20 overflow-hidden border border-white/10">
          <Image
            src="/images/Before-After hair.png"
            alt="Before and After using ALBA Hair Oil"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 flex">
            <div className="w-1/2 flex items-end justify-start p-6">
              <span className="bg-black/60 text-offwhite/60 text-xs uppercase tracking-widest px-3 py-1 border border-white/10">Before</span>
            </div>
            <div className="w-1/2 flex items-end justify-end p-6">
              <span className="bg-gold/20 text-gold text-xs uppercase tracking-widest px-3 py-1 border border-gold/30">After</span>
            </div>
          </div>
        </div>

        {/* 4-Stage Timeline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {stages.map((stage, idx) => (
            <div key={idx} className="relative">
              <div className="text-gold text-xs tracking-widest uppercase mb-2">{stage.time}</div>
              <div className="flex items-center gap-3 mb-3">
                <span className="w-7 h-7 rounded-full border-2 border-gold flex items-center justify-center text-gold text-xs font-bold shrink-0">
                  {idx + 1}
                </span>
                <h3 className="font-heading text-xl font-semibold text-offwhite">{stage.title}</h3>
              </div>
              {idx < stages.length - 1 && (
                <div className="hidden lg:block absolute top-9 right-0 translate-x-1/2 w-px h-full border-r border-dashed border-gold/20" />
              )}
              <p className="text-offwhite/70 leading-relaxed text-sm">{stage.desc}</p>
            </div>
          ))}
        </div>

        {/* How to Use */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative w-full aspect-[4/3] overflow-hidden">
            <Image
              src="/images/Application ritual.png"
              alt="Applying ALBA Hair Oil"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h3 className="font-heading text-3xl font-bold text-gold mb-8">{t("howToTitle")}</h3>
            <ol className="space-y-5">
              {steps.map((step, idx) => (
                <li key={idx} className="flex gap-4 items-start">
                  <span className="text-gold font-heading font-bold text-lg w-6 shrink-0">{idx + 1}.</span>
                  <span className="text-offwhite/80 leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
