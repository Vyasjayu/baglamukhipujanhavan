
"use client";

import { Languages } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="flex items-center gap-1 rounded-full border border-[#d6ad62]/30 bg-[#21170f] p-1">
      <Languages size={17} className="ml-2 text-[#d6ad62]" />

      <button
        onClick={() => setLang("en")}
        aria-label="Switch to English"
        aria-pressed={lang === "en"}
        className={`rounded-full px-3 py-2 text-xs font-semibold transition-all ${
          lang === "en"
            ? "bg-[#d6ad62] text-[#17110d]"
            : "text-[#f3e4ca] hover:bg-white/10"
        }`}
      >
        EN
      </button>

      <button
        onClick={() => setLang("hi")}
        aria-label="हिंदी भाषा चुनें"
        aria-pressed={lang === "hi"}
        className={`rounded-full px-3 py-2 text-xs font-semibold transition-all ${
          lang === "hi"
            ? "bg-[#d6ad62] text-[#17110d]"
            : "text-[#f3e4ca] hover:bg-white/10"
        }`}
      >
        हिंदी
      </button>
    </div>
  );
}
