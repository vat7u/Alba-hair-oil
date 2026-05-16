import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";

export function Footer() {
  const t = useTranslations("Footer");

  return (
    <footer className="bg-[#070707] border-t border-white/10 py-16">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="flex flex-col items-center gap-8">
          {/* Logo */}
          <div className="text-center">
            <h2 className="font-heading text-4xl font-bold text-gold tracking-widest">ALBA</h2>
            <p className="text-offwhite/50 text-sm mt-1 tracking-widest uppercase">{t("tagline")}</p>
          </div>

          {/* Language Toggle */}
          <div className="flex gap-4 text-sm">
            <Link href="/" locale="en" className="text-offwhite/50 hover:text-gold transition-colors">EN</Link>
            <span className="text-white/20">|</span>
            <Link href="/" locale="fr" className="text-offwhite/50 hover:text-gold transition-colors">FR</Link>
            <span className="text-white/20">|</span>
            <Link href="/" locale="ar" className="text-offwhite/50 hover:text-gold transition-colors">AR</Link>
          </div>

          {/* Domain */}
          <div className="text-offwhite/30 text-sm tracking-widest">albaoil.ma</div>

          {/* Legal Links */}
          <div className="flex flex-wrap justify-center gap-6 text-xs text-offwhite/30">
            <a href="#" className="hover:text-gold transition-colors">{t("privacy")}</a>
            <a href="#" className="hover:text-gold transition-colors">{t("return")}</a>
            <a href="#" className="hover:text-gold transition-colors">{t("terms")}</a>
          </div>

          <div className="text-offwhite/20 text-xs">
            © {new Date().getFullYear()} ALBA Hair Oil. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
