
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ArrowUpRight,
  Flower2,
  ChevronRight,
  Sparkles,
  ShieldCheck,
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
  // { key: "admin", href: "/admin/login", admin: true },
] as const;

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { t, lang } = useLanguage();
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const closeMenu = () => setMobileMenuOpen(false);

  // Admin label is independent of LanguageContext translations.
  const getLabel = (item: (typeof navigation)[number]) => {
    // if (item.key === "admin") return lang === "hi" ? "एडमिन" : "Admin";
    return t[item.key];
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#d6ad62]/20 bg-[#100904]/95 shadow-[0_8px_30px_rgba(0,0,0,0.18)] backdrop-blur-2xl">

      {/* Top announcement strip */}
      <div className="hidden border-b border-[#d6ad62]/10 bg-[#21170f]/70 sm:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 lg:px-8">
          <div className="flex items-center gap-2">
            <Sparkles size={12} className="text-[#d6ad62]" />
            <p className="text-[10px] font-medium tracking-[0.16em] text-[#c9b18b]">
              {lang === "hi"
                ? "माँ बगलामुखी की कृपा एवं आशीर्वाद"
                : "DIVINE BLESSINGS OF MAA BAGLAMUKHI"}
            </p>
          </div>

          <p className="text-[10px] tracking-wider text-[#a99a83]">
            {lang === "hi" ? "नलखेड़ा धाम" : "NALKHEDA DHAM"}
          </p>
        </div>
      </div>

      {/* Main Header */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">

        {/* Brand */}
        <Link
          href="/"
          onClick={closeMenu}
          className="group flex min-w-0 items-center gap-3"
          aria-label="Nalkheda Dham Home"
        >
          <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#d6ad62]/50 bg-gradient-to-br from-[#352417] to-[#17100a] shadow-[0_0_22px_rgba(214,173,98,0.12)] transition-all duration-300 group-hover:border-[#f0d18e] group-hover:shadow-[0_0_25px_rgba(214,173,98,0.25)] sm:h-12 sm:w-12">
            <div className="absolute inset-1 rounded-full border border-[#d6ad62]/20" />
            <Flower2
              size={25}
              strokeWidth={1.5}
              className="text-[#e6c27d] transition-transform duration-500 group-hover:rotate-45 sm:h-7 sm:w-7"
            />
          </div>

          <div className="min-w-0">
            <h1 className="truncate font-[var(--font-playfair)] text-[17px] font-bold tracking-[0.04em] text-[#f3e4ca] transition-colors group-hover:text-[#f0d18e] sm:text-xl lg:text-[22px]">
              NALKHEDA DHAM
            </h1>

            <div className="mt-0.5 flex items-center gap-2">
              <span className="h-px w-4 bg-[#d6ad62]/70" />
              <p className="text-[8px] font-semibold tracking-[0.27em] text-[#d6ad62] sm:text-[9px]">
                MAA BAGLAMUKHI
              </p>
              <span className="h-px w-4 bg-[#d6ad62]/70" />
            </div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 xl:flex">
          {navigation.map((item) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`group relative flex items-center gap-1.5 rounded-full px-3 py-2.5 text-[13px] font-medium transition-all duration-300 ${
                  active
                    ? "bg-[#d6ad62]/10 text-[#f0d18e]"
                    : "text-[#cdbfa9] hover:bg-[#d6ad62]/8 hover:text-[#f0d18e]"
                }`}
              >
                {/* {item.key === "admin" && (
                  <ShieldCheck size={14} className="text-[#d6ad62]" />
                )} */}

                {getLabel(item)}

                <span
                  className={`absolute bottom-1 left-1/2 h-[2px] -translate-x-1/2 rounded-full bg-[#d6ad62] transition-all duration-300 ${
                    active ? "w-5" : "w-0 group-hover:w-5"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 xl:flex">
          <LanguageToggle />

          <Link
            href="/booking"
            className="group relative flex items-center gap-2 overflow-hidden rounded-full border border-[#f0d18e]/50 bg-gradient-to-r from-[#d6ad62] via-[#e6c27d] to-[#d6ad62] px-5 py-3 text-[13px] font-bold text-[#17110d] shadow-[0_5px_20px_rgba(214,173,98,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(214,173,98,0.25)]"
          >
            <span className="relative z-10">{t.bookNow}</span>
            <ArrowUpRight
              size={16}
              className="relative z-10 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>

        {/* Mobile / Tablet Actions */}
        <div className="flex shrink-0 items-center gap-2 xl:hidden">
          <LanguageToggle />

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d6ad62]/30 bg-[#21170f] text-[#f3e4ca] transition-all duration-300 hover:border-[#d6ad62] hover:bg-[#d6ad62]/10 hover:text-[#f0d18e]"
          >
            {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        id="mobile-navigation"
        className={`grid overflow-hidden transition-all duration-300 ease-in-out xl:hidden ${
          mobileMenuOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="border-t border-[#d6ad62]/15 bg-gradient-to-b from-[#1b120c] to-[#100904] px-4 pb-6 pt-4 sm:px-6">

            {/* Mobile Menu Heading */}
            <div className="mb-3 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.22em] text-[#d6ad62]">
                  {lang === "hi" ? "मुख्य मेनू" : "EXPLORE"}
                </p>
                <p className="mt-1 text-xs text-[#a99a83]">
                  {lang === "hi"
                    ? "नलखेड़ा धाम में आपका स्वागत है"
                    : "Welcome to Nalkheda Dham"}
                </p>
              </div>

              <Flower2 size={23} className="text-[#d6ad62]/60" />
            </div>

            {/* Mobile Links */}
            <nav className="flex flex-col gap-1">
              {navigation.map((item, index) => {
                const active = isActive(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={active ? "page" : undefined}
                    tabIndex={mobileMenuOpen ? 0 : -1}
                    className={`group flex items-center justify-between rounded-xl border px-4 py-3.5 transition-all duration-200 ${
                      active
                        ? "border-[#d6ad62]/30 bg-[#d6ad62]/10 text-[#f0d18e]"
                        : "border-transparent text-[#e8d8c0] hover:border-[#d6ad62]/15 hover:bg-[#d6ad62]/5"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-semibold tabular-nums text-[#d6ad62]/60">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      {/* {item.key === "admin" && (
                        <ShieldCheck size={16} className="text-[#d6ad62]" />
                      )} */}

                      <span className="text-sm font-medium">
                        {getLabel(item)}
                      </span>
                    </div>

                    <ChevronRight
                      size={16}
                      className={`transition-transform duration-200 ${
                        active
                          ? "text-[#d6ad62]"
                          : "text-[#8e806c] group-hover:translate-x-1 group-hover:text-[#d6ad62]"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Mobile Booking Button */}
            <Link
              href="/booking"
              onClick={closeMenu}
              tabIndex={mobileMenuOpen ? 0 : -1}
              className="group mt-5 flex w-full items-center justify-center gap-2 rounded-full border border-[#f0d18e]/50 bg-gradient-to-r from-[#d6ad62] to-[#f0d18e] px-5 py-3.5 text-sm font-bold text-[#17110d] shadow-[0_5px_20px_rgba(214,173,98,0.15)] transition-all duration-300 hover:shadow-[0_8px_25px_rgba(214,173,98,0.25)]"
            >
              {t.bookNow}
              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            <div className="mt-5 flex items-center justify-center gap-2">
              <span className="h-px w-8 bg-[#d6ad62]/30" />
              <p className="text-[9px] tracking-[0.2em] text-[#a99a83]">
                MAA BAGLAMUKHI
              </p>
              <span className="h-px w-8 bg-[#d6ad62]/30" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
