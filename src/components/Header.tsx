
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  ArrowUpRight,
  Flower2,
} from "lucide-react";

import { useLanguage } from "@/context/LanguageContext";
import LanguageToggle from "@/components/LanguageToggle";

const navigation = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "mahavidya", href: "/dashamahavidya" },
  { key: "pooja", href: "/pooja-havan" },
  { key: "gallery", href: "/gallery" },
  { key: "contact", href: "/contact" },
] as const;

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-50 border-b border-[#d6ad62]/15 bg-[#100904]/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d6ad62]/50 bg-[#21170f]">
            <Flower2 size={25} className="text-[#d6ad62]" />
          </div>

          <div>
            <h1 className="font-[var(--font-playfair)] text-lg font-bold tracking-wide text-[#f3e4ca] sm:text-xl">
              NALKHEDA DHAM
            </h1>
            <p className="text-[9px] tracking-[0.25em] text-[#d6ad62] sm:text-[10px]">
              MAA BAGLAMUKHI
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#e8d8c0] transition-colors hover:text-[#d6ad62]"
            >
              {t[item.key]}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <LanguageToggle />

          <Link
            href="/booking"
            className="flex items-center gap-2 rounded-full bg-[#d6ad62] px-5 py-3 text-sm font-bold text-[#17110d] transition-all hover:bg-[#f0d18e]"
          >
            {t.bookNow}
            <ArrowUpRight size={17} />
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <LanguageToggle />

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d6ad62]/30 text-[#f3e4ca]"
          >
            {mobileMenuOpen ? (
              <X size={22} />
            ) : (
              <Menu size={22} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-[#d6ad62]/15 bg-[#17110d] px-5 py-5 lg:hidden">
          <nav className="flex flex-col">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="border-b border-white/5 py-4 text-sm font-medium text-[#f3e4ca] transition-colors hover:text-[#d6ad62]"
              >
                {t[item.key]}
              </Link>
            ))}
          </nav>

          <Link
            href="/booking"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#d6ad62] px-5 py-3.5 text-sm font-bold text-[#17110d]"
          >
            {t.bookNow}
            <ArrowUpRight size={17} />
          </Link>
        </div>
      )}
    </header>
  );
}
