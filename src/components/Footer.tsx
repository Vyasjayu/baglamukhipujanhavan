
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import {
  Flower2,
  MapPin,
  Mail,
  Phone,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Heart,
} from "lucide-react";

import { useLanguage } from "@/context/LanguageContext";

const quickLinks = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "mahavidya", href: "/dashamahavidya" },
  { key: "pooja", href: "/pooja-havan" },
  { key: "gallery", href: "/gallery" },
  { key: "contact", href: "/contact" },
];

const services = [
  { href: "/pooja-havan", en: "Pooja Services", hi: "पूजा सेवाएं" },
  { href: "/pooja-havan", en: "Vedic Havan", hi: "वैदिक हवन" },
  { href: "/pooja-havan", en: "Maa Baglamukhi Pooja", hi: "माँ बगलामुखी पूजा" },
  { href: "/booking", en: "Book a Pooja", hi: "पूजा बुक करें" },
];

const translations = {
  en: {
    explore: "EXPLORE",
    quickLinks: "Quick Links",
    offerings: "WHAT WE OFFER",
    services: "Our Services",
    getInTouch: "GET IN TOUCH",
    contact: "Contact Us",
    location: "Our Location",
    locationText: "Pitambara Dham, Madhya Pradesh, India",
    call: "Call Us",
    phoneText: "Contact number to be updated",
    email: "Email Us",
    emailText: "Email address to be updated",
    tagline: "Maa Baglamukhi's Divine Blessings",
    description:
      "Discover the divine grace of Maa Baglamukhi. Explore devotional pooja, sacred havan and traditional Vedic rituals with faith and devotion.",
    devotional: "Devotional Services",
    vedic: "Vedic Pooja & Havan",
    faith: "Devotion & Faith",
    copyright: "All rights reserved.",
    privacy: "Privacy Policy",
    terms: "Terms & Conditions",
    refund: "Refund & Cancellation",
    madeWith: "MADE WITH",
    forDevotion: "FOR DEVOTION",
  },

  hi: {
    explore: "हमारे बारे में जानें",
    quickLinks: "महत्वपूर्ण लिंक",
    offerings: "हमारी सेवाएं",
    services: "हमारी पूजा सेवाएं",
    getInTouch: "संपर्क करें",
    contact: "हमसे संपर्क करें",
    location: "हमारा स्थान",
    locationText: "पीताम्बरा धाम, मध्य प्रदेश, भारत",
    call: "फोन करें",
    phoneText: "संपर्क नंबर जल्द अपडेट किया जाएगा",
    email: "ईमेल करें",
    emailText: "ईमेल पता जल्द अपडेट किया जाएगा",
    tagline: "माँ बगलामुखी का दिव्य आशीर्वाद",
    description:
      "माँ बगलामुखी की दिव्य कृपा और आशीर्वाद का अनुभव करें। श्रद्धा और भक्ति के साथ पूजा, पवित्र हवन एवं पारंपरिक वैदिक अनुष्ठानों की जानकारी प्राप्त करें।",
    devotional: "धार्मिक सेवाएं",
    vedic: "वैदिक पूजा एवं हवन",
    faith: "श्रद्धा और भक्ति",
    copyright: "सर्वाधिकार सुरक्षित।",
    privacy: "गोपनीयता नीति",
    terms: "नियम एवं शर्तें",
    refund: "रिफंड एवं रद्दीकरण",
    madeWith: "भक्ति के साथ बनाया गया",
    forDevotion: "माँ के चरणों में समर्पित",
  },
};

export default function Footer() {
  const { t, lang } = useLanguage();

  const [currentYear, setCurrentYear] = useState<number | null>(null);

  const isHindi = lang === "hi";
  const content = isHindi ? translations.hi : translations.en;

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  const formattedYear =
    currentYear === null
      ? "2026"
      : new Intl.NumberFormat(isHindi ? "hi-IN" : "en-IN", {
          useGrouping: false,
        }).format(currentYear);

  const localizedQuickLinks = {
    home: isHindi ? "होम" : "Home",
    about: isHindi ? "हमारे बारे में" : "About Us",
    mahavidya: isHindi ? "दशमहाविद्या" : "Dashamahavidya",
    pooja: isHindi ? "पूजा एवं हवन" : "Pooja & Havan",
    gallery: isHindi ? "गैलरी" : "Gallery",
    contact: isHindi ? "संपर्क करें" : "Contact",
  };

  return (
    <footer
      className="relative isolate overflow-hidden border-t border-[#d6ad62]/25 bg-[#0b0704]"
      lang={isHindi ? "hi" : "en"}
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-10 -z-10 h-72 w-72 rounded-full bg-[#d6ad62]/[0.035] blur-3xl" />

      <div className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-80 w-80 rounded-full bg-[#d6ad62]/[0.04] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">

        {/* Decorative top */}
        <div className="flex items-center justify-center gap-3 pt-10 sm:pt-12">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#d6ad62]/60" />

          <Flower2
            size={20}
            strokeWidth={1.5}
            className="text-[#d6ad62]"
          />

          <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#d6ad62]/60" />
        </div>

        {/* Main footer grid */}
        <div className="grid gap-11 py-12 sm:py-14 md:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_0.9fr_1.1fr] lg:gap-10">

          {/* Brand */}
          <div className="lg:pr-5">

            <Link
              href="/"
              className="group inline-flex items-center gap-3"
              aria-label="Pitambara Dham Home"
            >
              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#d6ad62]/40 bg-gradient-to-br from-[#d6ad62]/20 to-[#d6ad62]/[0.04] shadow-lg shadow-[#d6ad62]/5 transition duration-500 group-hover:rotate-6 group-hover:border-[#e6c27d]/70">

                <Flower2
                  size={29}
                  strokeWidth={1.5}
                  className="text-[#e6c27d]"
                />

                <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-[#0b0704] bg-[#d6ad62]" />
              </div>

              <div>
                <h2 className="font-[var(--font-playfair)] text-xl font-bold tracking-wide text-[#f3e4ca] sm:text-2xl">
                  Pitambara Dham
                </h2>

                <p className="mt-1 text-[9px] font-semibold tracking-[0.32em] text-[#d6ad62] sm:text-[10px]">
                  MAA BAGLAMUKHI
                </p>
              </div>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-[#a99a83]">
              {content.description}
            </p>

            {/* Spiritual tagline */}
            <div className="mt-6 flex items-center gap-3 rounded-xl border border-[#d6ad62]/15 bg-[#d6ad62]/[0.045] px-4 py-3">

              <Sparkles
                size={18}
                className="shrink-0 text-[#d6ad62]"
              />

              <p className="font-[var(--font-playfair)] text-sm text-[#e6c27d]">
                {content.tagline}
              </p>
            </div>

          </div>

          {/* Quick links */}
          <div>

            <div className="mb-6">
              <p className="mb-2 text-[10px] font-semibold tracking-[0.2em] text-[#d6ad62]">
                {content.explore}
              </p>

              <h3 className="font-[var(--font-playfair)] text-xl font-semibold text-[#f3e4ca]">
                {content.quickLinks}
              </h3>

              <div className="mt-3 h-[2px] w-10 rounded-full bg-[#d6ad62]" />
            </div>

            <div className="flex flex-col gap-4">
              {quickLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex w-fit items-center gap-2 text-sm text-[#a99a83] transition-all duration-300 hover:translate-x-1 hover:text-[#e6c27d]"
                >
                  <ChevronRight
                    size={15}
                    className={`shrink-0 text-[#d6ad62]/70 transition-transform duration-300 group-hover:translate-x-1 ${
                      isHindi ? "rotate-180" : ""
                    }`}
                  />

                  <span>
                    {localizedQuickLinks[
                      item.key as keyof typeof localizedQuickLinks
                    ]}
                  </span>
                </Link>
              ))}
            </div>

          </div>

          {/* Services */}
          <div>

            <div className="mb-6">
              <p className="mb-2 text-[10px] font-semibold tracking-[0.2em] text-[#d6ad62]">
                {content.offerings}
              </p>

              <h3 className="font-[var(--font-playfair)] text-xl font-semibold text-[#f3e4ca]">
                {content.services}
              </h3>

              <div className="mt-3 h-[2px] w-10 rounded-full bg-[#d6ad62]" />
            </div>

            <div className="flex flex-col gap-4">
              {services.map((item, index) => (
                <Link
                  key={`${item.href}-${index}`}
                  href={item.href}
                  className="group flex w-fit items-center gap-2 text-sm text-[#a99a83] transition-all duration-300 hover:translate-x-1 hover:text-[#e6c27d]"
                >
                  <ChevronRight
                    size={15}
                    className={`shrink-0 text-[#d6ad62]/70 transition-transform group-hover:translate-x-1 ${
                      isHindi ? "rotate-180" : ""
                    }`}
                  />

                  <span>{isHindi ? item.hi : item.en}</span>
                </Link>
              ))}
            </div>

          </div>

          {/* Contact */}
          <div>

            <div className="mb-6">
              <p className="mb-2 text-[10px] font-semibold tracking-[0.2em] text-[#d6ad62]">
                {content.getInTouch}
              </p>

              <h3 className="font-[var(--font-playfair)] text-xl font-semibold text-[#f3e4ca]">
                {content.contact}
              </h3>

              <div className="mt-3 h-[2px] w-10 rounded-full bg-[#d6ad62]" />
            </div>

            <div className="space-y-3">

              {/* Location */}
              <div className="group flex gap-3 rounded-xl border border-[#d6ad62]/10 bg-[#d6ad62]/[0.035] p-3.5 transition duration-300 hover:border-[#d6ad62]/30 hover:bg-[#d6ad62]/[0.07]">

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#d6ad62]/20 bg-[#d6ad62]/10">
                  <MapPin size={17} className="text-[#d6ad62]" />
                </div>

                <div>
                  <p className="mb-1 text-xs font-semibold text-[#e6c27d]">
                    {content.location}
                  </p>

                  <p className="text-xs leading-5 text-[#a99a83]">
                    {content.locationText}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="group flex gap-3 rounded-xl border border-[#d6ad62]/10 bg-[#d6ad62]/[0.035] p-3.5 transition duration-300 hover:border-[#d6ad62]/30 hover:bg-[#d6ad62]/[0.07]">

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#d6ad62]/20 bg-[#d6ad62]/10">
                  <Phone size={17} className="text-[#d6ad62]" />
                </div>

                <div>
                  <p className="mb-1 text-xs font-semibold text-[#e6c27d]">
                    {content.call}
                  </p>

                  <p className="text-xs leading-5 text-[#a99a83]">
                    {content.phoneText}
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="group flex gap-3 rounded-xl border border-[#d6ad62]/10 bg-[#d6ad62]/[0.035] p-3.5 transition duration-300 hover:border-[#d6ad62]/30 hover:bg-[#d6ad62]/[0.07]">

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#d6ad62]/20 bg-[#d6ad62]/10">
                  <Mail size={17} className="text-[#d6ad62]" />
                </div>

                <div>
                  <p className="mb-1 text-xs font-semibold text-[#e6c27d]">
                    {content.email}
                  </p>

                  <p className="break-all text-xs leading-5 text-[#a99a83]">
                    {content.emailText}
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Trust strip */}
        <div className="mb-8 flex flex-col items-center justify-center gap-4 rounded-2xl border border-[#d6ad62]/15 bg-gradient-to-r from-[#d6ad62]/[0.035] via-[#d6ad62]/[0.08] to-[#d6ad62]/[0.035] px-5 py-5 text-center sm:flex-row sm:gap-5">

          <div className="flex items-center gap-2">
            <ShieldCheck size={18} className="text-[#d6ad62]" />

            <span className="text-xs font-medium text-[#e6c27d]">
              {content.devotional}
            </span>
          </div>

          <span className="hidden h-4 w-px bg-[#d6ad62]/25 sm:block" />

          <div className="flex items-center gap-2">
            <Flower2 size={17} className="text-[#d6ad62]" />

            <span className="text-xs font-medium text-[#e6c27d]">
              {content.vedic}
            </span>
          </div>

          <span className="hidden h-4 w-px bg-[#d6ad62]/25 sm:block" />

          <div className="flex items-center gap-2">
            <Heart size={17} className="text-[#d6ad62]" />

            <span className="text-xs font-medium text-[#e6c27d]">
              {content.faith}
            </span>
          </div>

        </div>

        {/* Copyright and policies */}
        <div className="flex flex-col items-center justify-between gap-5 border-t border-[#d6ad62]/15 py-7 text-center sm:flex-row sm:text-left">

          <p className="text-xs leading-6 text-[#82745f]">
            © {formattedYear} Pitambara Dham.
            {" "}
            {content.copyright}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3 text-xs">

            <Link
              href="/privacy-policy"
              className="text-[#a99a83] transition duration-300 hover:text-[#e6c27d]"
            >
              {content.privacy}
            </Link>

            <span className="h-3 w-px bg-[#d6ad62]/25" />

            <Link
              href="/terms"
              className="text-[#a99a83] transition duration-300 hover:text-[#e6c27d]"
            >
              {content.terms}
            </Link>

            <span className="h-3 w-px bg-[#d6ad62]/25" />

            <Link
              href="/refund-cancellation"
              className="text-[#a99a83] transition duration-300 hover:text-[#e6c27d]"
            >
              {content.refund}
            </Link>

          </div>
        </div>

        {/* Final branding */}
        <div className="border-t border-[#d6ad62]/10 py-4 text-center">

          <p className="flex flex-wrap items-center justify-center gap-1 text-[10px] tracking-[0.12em] text-[#82745f]">

            {isHindi ? (
              <>
                <Heart
                  size={11}
                  className="fill-[#d6ad62] text-[#d6ad62]"
                />
                {content.madeWith}
              </>
            ) : (
              <>
                {content.madeWith}

                <Heart
                  size={11}
                  className="fill-[#d6ad62] text-[#d6ad62]"
                />

                {content.forDevotion}
              </>
            )}

          </p>

        </div>

      </div>
    </footer>
  );
}
