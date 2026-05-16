"use client";
import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/routing";

export function Navbar() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const locales = [
    { code: "en", label: "EN" },
    { code: "fr", label: "FR" },
    { code: "ar", label: "AR" },
  ];

  const switchLocale = (newLocale: string) => {
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-black/80 backdrop-blur-md border-b border-white/5">
      {/* Logo */}
      <span className="font-heading text-2xl font-bold text-gold tracking-widest">ALBA</span>

      {/* Language Toggle */}
      <div className="flex items-center gap-1 bg-white/5 rounded-none border border-white/10 p-1">
        {locales.map(({ code, label }) => (
          <button
            key={code}
            onClick={() => switchLocale(code)}
            className={`px-3 py-1 text-xs font-semibold tracking-widest uppercase transition-all duration-200 ${
              locale === code
                ? "bg-gold text-black"
                : "text-offwhite/50 hover:text-gold"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </header>
  );
}
