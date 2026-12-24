
"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Flower2,
  Sparkles,
  Flame,
  ShieldCheck,
  Heart,
  BookOpen,
  HandHeart,
  CalendarDays,
  ChevronRight,
  CircleCheck,
  Landmark,
  Quote,
} from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SectionHeading from "@/components/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";

export default function Home() {
  const { lang, t } = useLanguage();
  const isHindi = lang === "hi";
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const main = mainRef.current;
    if (!main) return;

    const elements = main.querySelectorAll<HTMLElement>(
      ".scroll-reveal, .scroll-card"
    );

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      elements.forEach((element) => {
        element.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -45px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const poojaCards = [
    {
      icon: Flower2,
      number: "01",
      title: isHindi ? "विशेष पूजा" : "Special Pooja",
      description: isHindi
        ? "विभिन्न पारंपरिक पूजा एवं वैदिक अनुष्ठानों की जानकारी प्राप्त करें।"
        : "Explore traditional pooja ceremonies and sacred Vedic rituals.",
    },
    {
      icon: Flame,
      number: "02",
      title: isHindi ? "वैदिक हवन" : "Vedic Havan",
      description: isHindi
        ? "पारंपरिक वैदिक विधि और मंत्रोच्चार से जुड़े हवन के बारे में जानें।"
        : "Discover traditional havan ceremonies and their spiritual significance.",
    },
    {
      icon: ShieldCheck,
      number: "03",
      title: isHindi ? "माँ बगलामुखी साधना" : "Maa Baglamukhi Sadhana",
      description: isHindi
        ? "माँ बगलामुखी से जुड़ी आध्यात्मिक परंपराओं को जानें।"
        : "Learn about the spiritual traditions associated with Maa Baglamukhi.",
    },
  ];

  const features = [
    {
      icon: Landmark,
      title: isHindi ? "प्राचीन आध्यात्मिक परंपरा" : "Spiritual Heritage",
      description: isHindi
        ? "माँ बगलामुखी की उपासना और उनसे जुड़ी धार्मिक परंपराओं का परिचय।"
        : "Discover the worship traditions and spiritual heritage of Maa Baglamukhi.",
    },
    {
      icon: BookOpen,
      title: isHindi ? "पूजा की जानकारी" : "Pooja Guidance",
      description: isHindi
        ? "विभिन्न पूजा एवं हवन विधियों के बारे में जानकारी प्राप्त करें।"
        : "Understand different pooja and havan rituals before making an enquiry.",
    },
    {
      icon: HandHeart,
      title: isHindi ? "श्रद्धा और भक्ति" : "Faith & Devotion",
      description: isHindi
        ? "भक्ति, श्रद्धा और आध्यात्मिक चिंतन को समर्पित एक स्थान।"
        : "A space dedicated to faith, devotion and spiritual reflection.",
    },
  ];

  const steps = [
    {
      number: "01",
      title: isHindi ? "पूजा चुनें" : "Choose a Pooja",
      description: isHindi
        ? "अपनी आवश्यकता के अनुसार पूजा या हवन की जानकारी देखें।"
        : "Explore the available pooja and havan information.",
    },
    {
      number: "02",
      title: isHindi ? "पूछताछ करें" : "Submit Enquiry",
      description: isHindi
        ? "बुकिंग फॉर्म के माध्यम से अपनी जानकारी साझा करें।"
        : "Share your details and preferred requirements through the enquiry form.",
    },
    {
      number: "03",
      title: isHindi ? "जानकारी प्राप्त करें" : "Receive Information",
      description: isHindi
        ? "आयोजन, उपलब्धता और अन्य आवश्यक जानकारियों पर चर्चा करें।"
        : "Discuss arrangements, availability and other necessary details.",
    },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#100904] text-[#f3e4ca]">
      <Header />

      <main ref={mainRef}>
        {/* HERO */}
        <section className="hero-section relative isolate flex min-h-[680px] items-center overflow-hidden border-b border-[#d6ad62]/20 sm:min-h-[760px] lg:min-h-[820px]">
          <div className="absolute inset-0 -z-30">
            <img
              src="/images/baglamukhi-hero.png"
              alt="Maa Baglamukhi"
              fetchPriority="high"
              className="hero-image h-full w-full object-cover object-center"
            />
          </div>

          <div className="absolute inset-0 -z-20 bg-[#100904]/65" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#100904]/95 via-[#100904]/80 to-[#100904]/35" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#100904] via-transparent to-[#100904]/20" />

          <div className="pointer-events-none absolute -right-20 top-20 -z-10 h-80 w-80 rounded-full bg-[#d6ad62]/15 blur-[120px]" />

          <div className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 lg:px-10">
            <div className="hero-content max-w-3xl text-center lg:text-left">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#d6ad62]/40 bg-[#100904]/65 px-4 py-2.5 backdrop-blur-xl">
                <Sparkles size={15} className="text-[#e6c27d]" />
                <span className="text-[10px] font-semibold tracking-[0.2em] text-[#f0d18e] sm:text-xs">
                  {t.announcement}
                </span>
              </div>

              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#e6c27d] sm:text-sm">
                {isHindi
                  ? "श्री पीताम्बरा धाम में आपका स्वागत है"
                  : "Welcome to Shri Pitambara Dham"}
              </p>

              <h1 className="font-[var(--font-playfair)] text-4xl font-bold leading-[1.2] text-[#fff3df] drop-shadow-2xl sm:text-5xl md:text-6xl lg:text-7xl">
                {t.heroTitle}
              </h1>

              <div className="mx-auto mt-7 flex items-center justify-center gap-3 lg:mx-0 lg:justify-start">
                <span className="h-px w-12 bg-[#d6ad62]" />
                <Flower2 size={19} className="text-[#e6c27d]" />
                <span className="h-px w-12 bg-[#d6ad62]" />
              </div>

              <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-[#f0e1c9]/90 sm:text-base sm:leading-9 lg:mx-0">
                {t.heroDescription}
              </p>

              <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row sm:flex-wrap lg:justify-start">
                <Link
                  href="/pooja-havan"
                  className="inline-flex min-h-13 items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#d6ad62] to-[#f0d18e] px-8 py-4 text-sm font-bold text-[#21170f] shadow-[0_8px_35px_rgba(214,173,98,0.25)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(214,173,98,0.4)]"
                >
                  {t.exploreButton}
                  <ArrowUpRight size={18} />
                </Link>

                <Link
                  href="/booking"
                  className="inline-flex min-h-13 items-center justify-center gap-3 rounded-full border border-[#e6c27d]/60 bg-[#100904]/55 px-8 py-4 text-sm font-semibold text-[#f0d18e] backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-[#d6ad62]/15"
                >
                  {t.bookButton}
                  <ArrowRight size={18} />
                </Link>
              </div>

              <div className="mx-auto mt-14 grid max-w-2xl grid-cols-3 border-t border-[#d6ad62]/30 pt-7 lg:mx-0">
                <div className="text-center lg:text-left">
                  <p className="font-[var(--font-playfair)] text-3xl text-[#f0d18e] sm:text-4xl">ॐ</p>
                  <p className="mt-2 text-[10px] text-[#f0e1c9]/80 sm:text-xs">
                    {isHindi ? "पवित्र परंपरा" : "Sacred Tradition"}
                  </p>
                </div>

                <div className="border-x border-[#d6ad62]/20 text-center">
                  <p className="font-[var(--font-playfair)] text-3xl text-[#f0d18e] sm:text-4xl">माँ</p>
                  <p className="mt-2 text-[10px] text-[#f0e1c9]/80 sm:text-xs">
                    {isHindi ? "दिव्य कृपा" : "Divine Grace"}
                  </p>
                </div>

                <div className="text-center lg:text-left">
                  <p className="font-[var(--font-playfair)] text-3xl text-[#f0d18e] sm:text-4xl">पूजा</p>
                  <p className="mt-2 text-[10px] text-[#f0e1c9]/80 sm:text-xs">
                    {isHindi ? "वैदिक अनुष्ठान" : "Vedic Rituals"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-[#d6ad62]/70 md:flex">
            <span className="h-px w-10 bg-[#d6ad62]/40" />
            <span className="text-[9px] tracking-[0.4em]">PITAMBARA DHAM</span>
            <span className="h-px w-10 bg-[#d6ad62]/40" />
          </div>
        </section>

        {/* INTRODUCTION STRIP */}
        <section className="scroll-reveal relative z-10 mx-auto -mt-1 max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#d6ad62]/20 bg-gradient-to-r from-[#21170f] via-[#2a1c10] to-[#21170f] sm:grid-cols-3">
            {[
              {
                icon: Flower2,
                title: isHindi ? "माँ बगलामुखी" : "Maa Baglamukhi",
                subtitle: isHindi ? "दस महाविद्याओं में से एक" : "One of the Dasha Mahavidyas",
              },
              {
                icon: Flame,
                title: isHindi ? "पूजा एवं हवन" : "Pooja & Havan",
                subtitle: isHindi ? "पारंपरिक वैदिक अनुष्ठान" : "Traditional Vedic Rituals",
              },
              {
                icon: Heart,
                title: isHindi ? "श्रद्धा एवं भक्ति" : "Faith & Devotion",
                subtitle: isHindi ? "आध्यात्मिक चिंतन का मार्ग" : "A Path of Spiritual Reflection",
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`flex items-center gap-4 px-6 py-6 ${
                    index !== 2 ? "border-b border-[#d6ad62]/15 sm:border-b-0 sm:border-r" : ""
                  }`}
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#d6ad62]/25 bg-[#d6ad62]/10">
                    <Icon size={22} className="text-[#e6c27d]" />
                  </div>
                  <div>
                    <h3 className="font-[var(--font-playfair)] text-base font-bold text-[#f3e4ca]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-[#a99a83]">{item.subtitle}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">
            <div className="scroll-reveal relative mx-auto w-full max-w-xl">
              <div className="absolute -inset-3 rounded-[2rem] border border-[#d6ad62]/20" />
              <div className="image-reveal relative overflow-hidden rounded-[1.7rem] border border-[#d6ad62]/30">
                <img
                  src="/images/baglamukhi-hero.png"
                  alt="Maa Baglamukhi spiritual image"
                  loading="lazy"
                  className="h-[360px] w-full object-cover object-center transition duration-700 hover:scale-105 sm:h-[480px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#100904]/90 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-7">
                  <p className="font-[var(--font-playfair)] text-2xl font-bold text-[#f0d18e]">
                    माँ बगलामुखी
                  </p>
                  <p className="mt-2 text-xs tracking-widest text-[#f3e4ca]/80">PITAMBARA DHAM</p>
                </div>
              </div>

              <div className="absolute -bottom-5 -right-3 flex h-20 w-20 items-center justify-center rounded-full border border-[#d6ad62]/40 bg-[#21170f] shadow-xl sm:-right-6 sm:h-24 sm:w-24">
                <Flower2 size={38} className="text-[#e6c27d]" />
              </div>
            </div>

            <div className="scroll-reveal">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#d6ad62]">
                {t.aboutLabel}
              </p>
              <h2 className="font-[var(--font-playfair)] text-3xl leading-tight text-[#f3e4ca] sm:text-4xl lg:text-5xl">
                {t.aboutTitle}
              </h2>

              <div className="my-6 flex items-center gap-3">
                <span className="h-px w-12 bg-[#d6ad62]" />
                <Flower2 size={17} className="text-[#e6c27d]" />
                <span className="h-px w-12 bg-[#d6ad62]/40" />
              </div>

              <p className="text-sm leading-8 text-[#b9a88f] sm:text-base">{t.aboutDescription}</p>

              <div className="mt-8 space-y-4">
                {[
                  isHindi
                    ? "माँ बगलामुखी की आध्यात्मिक परंपराओं का परिचय"
                    : "Introduction to Maa Baglamukhi's spiritual traditions",
                  isHindi
                    ? "पूजा एवं हवन से संबंधित उपयोगी जानकारी"
                    : "Useful information about pooja and havan",
                  isHindi
                    ? "दस महाविद्याओं के स्वरूपों का परिचय"
                    : "Explore the forms of the Dasha Mahavidyas",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CircleCheck size={18} className="mt-1 shrink-0 text-[#d6ad62]" />
                    <p className="text-sm leading-6 text-[#d5c3a6]">{item}</p>
                  </div>
                ))}
              </div>

              <Link
                href="/about"
                className="mt-9 inline-flex min-h-12 items-center gap-3 rounded-full border border-[#d6ad62]/40 px-7 py-3 text-sm font-semibold text-[#e6c27d] transition hover:bg-[#d6ad62]/10"
              >
                {t.readMore}
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section className="border-y border-[#d6ad62]/15 bg-[#17110d] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="scroll-reveal">
              <SectionHeading
                eyebrow={isHindi ? "हमारा परिचय" : "OUR SPIRITUAL SPACE"}
                title={isHindi ? "भक्ति, परंपरा और आध्यात्मिक ज्ञान" : "A Space for Faith, Tradition & Spiritual Knowledge"}
                description={
                  isHindi
                    ? "माँ बगलामुखी की उपासना, पूजा विधियों और आध्यात्मिक परंपराओं के बारे में जानें।"
                    : "Explore the traditions, rituals and spiritual significance associated with Maa Baglamukhi."
                }
                centered
              />
            </div>

            <div className="mt-14 grid gap-5 md:grid-cols-3">
              {features.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    style={{ transitionDelay: `${index * 120}ms` }}
                    className="scroll-card group rounded-3xl border border-[#d6ad62]/15 bg-gradient-to-b from-[#24190f] to-[#17110d] p-8 transition duration-300 hover:-translate-y-2 hover:border-[#d6ad62]/45 hover:shadow-[0_20px_50px_rgba(0,0,0,0.25)]"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#d6ad62]/25 bg-[#d6ad62]/10 transition group-hover:bg-[#d6ad62]/20">
                        <Icon size={26} className="text-[#e6c27d]" />
                      </div>
                      <span className="font-[var(--font-playfair)] text-4xl text-[#d6ad62]/20">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-7 font-[var(--font-playfair)] text-xl font-bold text-[#f3e4ca]">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-[#a99a83]">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* DASH MAHAVIDYA */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div className="scroll-reveal">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#d6ad62]">
                  {isHindi ? "दिव्य स्वरूप" : "DIVINE FORMS"}
                </p>
                <h2 className="font-[var(--font-playfair)] text-3xl leading-tight text-[#f3e4ca] sm:text-4xl lg:text-5xl">
                  {isHindi ? "दस महाविद्याओं का परिचय" : "Discover the Dasha Mahavidya"}
                </h2>
                <div className="my-6 flex items-center gap-3">
                  <span className="h-px w-12 bg-[#d6ad62]" />
                  <Sparkles size={17} className="text-[#e6c27d]" />
                  <span className="h-px w-12 bg-[#d6ad62]/40" />
                </div>
                <p className="text-sm leading-8 text-[#b9a88f] sm:text-base">
                  {isHindi
                    ? "दस महाविद्याएँ देवी के दस दिव्य स्वरूपों का प्रतिनिधित्व करती हैं। प्रत्येक स्वरूप का अपना आध्यात्मिक महत्व और उपासना परंपरा है।"
                    : "The Dasha Mahavidyas represent ten divine forms of the Goddess. Each form has its own spiritual significance and traditions of worship."}
                </p>
                <Link
                  href="/dashamahavidya"
                  className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-full bg-gradient-to-r from-[#d6ad62] to-[#f0d18e] px-7 py-3 text-sm font-bold text-[#21170f] transition hover:-translate-y-1"
                >
                  {isHindi ? "सभी स्वरूपों को जानें" : "Explore All Ten Forms"}
                  <ArrowUpRight size={17} />
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="scroll-card group relative overflow-hidden rounded-2xl border border-[#d6ad62]/20">
                  <img
                    src="/images/kali.jpg"
                    alt="Maa Kali"
                    loading="lazy"
                    className="h-52 w-full object-cover transition duration-700 group-hover:scale-110 sm:h-64"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#100904] via-transparent to-transparent" />
                  <p className="absolute bottom-4 left-4 font-[var(--font-playfair)] text-xl text-[#f0d18e]">माँ काली</p>
                </div>

                <div className="scroll-card group relative mt-9 overflow-hidden rounded-2xl border border-[#d6ad62]/20">
                  <img
                    src="/images/tara.jpg"
                    alt="Maa Tara"
                    loading="lazy"
                    className="h-52 w-full object-cover transition duration-700 group-hover:scale-110 sm:h-64"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#100904] via-transparent to-transparent" />
                  <p className="absolute bottom-4 left-4 font-[var(--font-playfair)] text-xl text-[#f0d18e]">माँ तारा</p>
                </div>

                <div className="scroll-card group relative -mt-5 overflow-hidden rounded-2xl border border-[#d6ad62]/20">
                  <img
                    src="/images/tripura-sundari.jpg"
                    alt="Maa Tripura Sundari"
                    loading="lazy"
                    className="h-52 w-full object-cover transition duration-700 group-hover:scale-110 sm:h-64"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#100904] via-transparent to-transparent" />
                  <p className="absolute bottom-4 left-4 font-[var(--font-playfair)] text-lg text-[#f0d18e]">
                    {isHindi ? "माँ त्रिपुर सुंदरी" : "Maa Tripura Sundari"}
                  </p>
                </div>

                <Link
                  href="/dashamahavidya"
                  className="scroll-card flex min-h-48 flex-col items-center justify-center rounded-2xl border border-[#d6ad62]/30 bg-gradient-to-br from-[#2a1c10] to-[#17110d] p-5 text-center transition hover:border-[#d6ad62]/60 sm:min-h-56"
                >
                  <Sparkles size={30} className="text-[#e6c27d]" />
                  <p className="mt-4 font-[var(--font-playfair)] text-xl text-[#f3e4ca]">
                    {isHindi ? "दस महाविद्याएँ" : "Dasha Mahavidya"}
                  </p>
                  <p className="mt-2 text-xs text-[#a99a83]">{isHindi ? "और जानें" : "Discover More"}</p>
                  <ArrowUpRight size={18} className="mt-3 text-[#d6ad62]" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* POOJA SECTION */}
        <section className="border-y border-[#d6ad62]/15 bg-[#17110d] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="scroll-reveal">
              <SectionHeading
                eyebrow={t.poojaLabel}
                title={t.poojaTitle}
                description={t.poojaDescription}
                centered
              />
            </div>

            <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {poojaCards.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    style={{ transitionDelay: `${index * 120}ms` }}
                    className="scroll-card group relative overflow-hidden rounded-3xl border border-[#d6ad62]/20 bg-gradient-to-b from-[#21170f] to-[#17110d] p-8 text-center transition duration-300 hover:-translate-y-2 hover:border-[#d6ad62]/50 hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
                  >
                    <span className="absolute right-5 top-4 font-[var(--font-playfair)] text-4xl text-[#d6ad62]/10">
                      {item.number}
                    </span>
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#d6ad62]/20 bg-[#d6ad62]/10 transition group-hover:bg-[#d6ad62]/20">
                      <Icon size={28} className="text-[#e6c27d]" />
                    </div>
                    <h3 className="mt-7 font-[var(--font-playfair)] text-xl font-bold text-[#f3e4ca]">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-[#a99a83]">{item.description}</p>
                    <Link
                      href="/pooja-havan"
                      className="mt-7 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#d6ad62] transition hover:text-[#f0d18e]"
                    >
                      {t.learnMore}
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                );
              })}
            </div>

            <div className="scroll-reveal mt-10 text-center">
              <Link
                href="/pooja-havan"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[#d6ad62]/40 px-8 py-3.5 text-sm font-semibold text-[#e6c27d] transition hover:bg-[#d6ad62]/10"
              >
                {t.viewAll}
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="scroll-reveal">
              <SectionHeading
                eyebrow={isHindi ? "सरल प्रक्रिया" : "SIMPLE PROCESS"}
                title={isHindi ? "पूजा संबंधी पूछताछ कैसे करें?" : "How to Make a Pooja Enquiry?"}
                description={
                  isHindi
                    ? "पूजा और हवन से जुड़ी जानकारी प्राप्त करने के लिए आसान प्रक्रिया।"
                    : "A simple way to enquire about pooja and havan arrangements."
                }
                centered
              />
            </div>

            <div className="relative mt-14 grid gap-6 md:grid-cols-3">
              {steps.map((step, index) => (
                <div
                  key={step.number}
                  style={{ transitionDelay: `${index * 120}ms` }}
                  className="scroll-card relative rounded-3xl border border-[#d6ad62]/20 bg-[#1b120b] p-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-[var(--font-playfair)] text-5xl text-[#d6ad62]/25">{step.number}</span>
                    {index === 0 ? (
                      <Flower2 className="text-[#d6ad62]" size={25} />
                    ) : index === 1 ? (
                      <CalendarDays className="text-[#d6ad62]" size={25} />
                    ) : (
                      <HandHeart className="text-[#d6ad62]" size={25} />
                    )}
                  </div>
                  <h3 className="mt-7 font-[var(--font-playfair)] text-xl font-bold text-[#f3e4ca]">{step.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[#a99a83]">{step.description}</p>
                  {index !== 2 && (
                    <ChevronRight
                      size={20}
                      className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-[#d6ad62]/30 bg-[#21170f] p-0.5 text-[#d6ad62] md:block"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DEVOTIONAL QUOTE */}
        <section className="px-5 pb-20 sm:px-8 sm:pb-28">
          <div className="scroll-reveal relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-[#d6ad62]/25 bg-gradient-to-br from-[#2a1c10] via-[#1b120b] to-[#100904] px-6 py-16 text-center sm:px-12 sm:py-20">
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#d6ad62]/10 blur-[100px]" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[#d6ad62]/10 blur-[100px]" />
            <div className="relative mx-auto max-w-3xl">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#d6ad62]/30 bg-[#d6ad62]/10">
                <Quote size={29} className="text-[#e6c27d]" />
              </div>
              <p className="mt-8 font-[var(--font-playfair)] text-2xl leading-relaxed text-[#f0d18e] sm:text-3xl">
                {isHindi
                  ? "श्रद्धा, भक्ति और माँ के चरणों में समर्पण ही आध्यात्मिक यात्रा का आधार है।"
                  : "Faith, devotion and surrender at the feet of the Divine form the foundation of a spiritual journey."}
              </p>
              <div className="mx-auto mt-7 flex items-center justify-center gap-3">
                <span className="h-px w-10 bg-[#d6ad62]/50" />
                <Flower2 size={17} className="text-[#d6ad62]" />
                <span className="h-px w-10 bg-[#d6ad62]/50" />
              </div>
              <p className="mt-4 text-xs tracking-[0.25em] text-[#a99a83]">
                {isHindi ? "जय माँ बगलामुखी" : "JAI MAA BAGLAMUKHI"}
              </p>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="px-5 pb-20 sm:px-8 sm:pb-28">
          <div className="scroll-reveal relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-[#d6ad62]/30 bg-gradient-to-br from-[#2a1c10] via-[#1b120b] to-[#100904] px-6 py-16 text-center shadow-2xl sm:px-12 sm:py-20">
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#d6ad62]/10 blur-[100px]" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[#d6ad62]/10 blur-[100px]" />
            <div className="relative">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#d6ad62]/30 bg-[#d6ad62]/10">
                <Heart size={29} className="text-[#e6c27d]" />
              </div>
              <h2 className="mx-auto mt-7 max-w-3xl font-[var(--font-playfair)] text-3xl font-bold leading-tight text-[#f3e4ca] sm:text-4xl lg:text-5xl">
                {isHindi
                  ? "माँ बगलामुखी की पूजा के लिए संपर्क करें"
                  : "Explore the Sacred Traditions of Maa Baglamukhi"}
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[#b9a88f] sm:text-base">
                {isHindi
                  ? "पूजा एवं हवन से संबंधित जानकारी और बुकिंग पूछताछ के लिए आगे बढ़ें।"
                  : "Explore pooja and havan information and submit your booking enquiry."}
              </p>
              <Link
                href="/booking"
                className="mt-9 inline-flex min-h-13 items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#d6ad62] to-[#f0d18e] px-8 py-4 text-sm font-bold text-[#21170f] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(214,173,98,0.25)]"
              >
                {t.bookNow}
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />

      <style jsx global>{`
        .scroll-reveal,
        .scroll-card {
          opacity: 0;
          transform: translate3d(0, 45px, 0);
          transition:
            opacity 850ms cubic-bezier(0.22, 1, 0.36, 1),
            transform 850ms cubic-bezier(0.22, 1, 0.36, 1);
          will-change: opacity, transform;
        }

        .scroll-reveal.is-visible,
        .scroll-card.is-visible {
          opacity: 1;
          transform: translate3d(0, 0, 0);
        }

        .hero-content {
          animation: heroEntrance 1s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .hero-image {
          animation: heroImageEntrance 1.8s ease-out both;
        }

        @keyframes heroEntrance {
          from {
            opacity: 0;
            transform: translate3d(0, 35px, 0);
          }
          to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }

        @keyframes heroImageEntrance {
          from {
            opacity: 0.65;
            transform: scale(1.08);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .scroll-reveal,
          .scroll-card,
          .hero-content,
          .hero-image {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </div>
  );
}
