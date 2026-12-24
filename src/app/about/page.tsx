
"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Flower2,
  ShieldCheck,
  Sparkles,
  Flame,
} from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SectionHeading from "@/components/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";

export default function AboutPage() {
  const { lang, t } = useLanguage();
  const hindi = lang === "hi";

  const features = [
    {
      icon: ShieldCheck,
      title: hindi ? "आध्यात्मिक परंपरा" : "Spiritual Tradition",
      description: hindi
        ? "माँ बगलामुखी की उपासना भारतीय आध्यात्मिक परंपराओं का महत्वपूर्ण हिस्सा है।"
        : "The worship of Maa Baglamukhi is an important part of Indian spiritual traditions.",
    },
    {
      icon: Flame,
      title: hindi ? "पूजा एवं हवन" : "Pooja & Havan",
      description: hindi
        ? "वैदिक विधियों और धार्मिक अनुष्ठानों के बारे में जानकारी प्राप्त करें।"
        : "Explore information about traditional Vedic pooja and havan rituals.",
    },
    {
      icon: Flower2,
      title: hindi ? "भक्ति एवं साधना" : "Devotion & Sadhana",
      description: hindi
        ? "भक्ति, साधना और आध्यात्मिक चिंतन की परंपराओं को जानें।"
        : "Discover traditions of devotion, spiritual practice and contemplation.",
    },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#100904] text-[#f3e4ca]">
      <Header />

      <main>
        {/* PAGE HERO */}
        <section className="relative overflow-hidden border-b border-[#d6ad62]/15">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(214,173,98,0.16),transparent_60%)]" />

          <div className="relative mx-auto max-w-7xl px-4 py-14 text-center sm:px-8 sm:py-20">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d6ad62]/30 bg-[#d6ad62]/10 px-4 py-2">
              <Sparkles size={15} className="text-[#d6ad62]" />
              <span className="text-xs font-semibold tracking-widest text-[#e6c27d]">
                {hindi ? "माँ बगलामुखी" : "MAA BAGLAMUKHI"}
              </span>
            </div>

            <h1 className="font-[var(--font-playfair)] text-4xl font-semibold sm:text-5xl lg:text-6xl">
              {hindi ? "माँ बगलामुखी का परिचय" : "About Maa Baglamukhi"}
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[#b9a88f] sm:text-base">
              {hindi
                ? "माँ बगलामुखी की उपासना, आध्यात्मिक परंपराओं और धार्मिक महत्व के बारे में जानें।"
                : "Discover the worship, spiritual traditions and religious significance of Maa Baglamukhi."}
            </p>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-16">
          <div className="relative mx-auto w-full max-w-[560px]">
            <div className="absolute -inset-2 rounded-3xl border border-[#d6ad62]/20" />

            <div className="relative overflow-hidden rounded-2xl border border-[#d6ad62]/30 bg-[#21170f] p-2">
              <img
                src="/images/baglamukhi-hero.png"
                alt="Maa Baglamukhi"
                className="block h-auto w-full rounded-xl object-contain"
              />
            </div>
          </div>

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#d6ad62]">
              {hindi ? "दिव्य स्वरूप" : "DIVINE PRESENCE"}
            </p>

            <h2 className="font-[var(--font-playfair)] text-3xl leading-tight text-[#f3e4ca] sm:text-4xl">
              {hindi
                ? "दस महाविद्याओं में माँ बगलामुखी"
                : "Maa Baglamukhi among the Dashamahavidyas"}
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-8 text-[#b9a88f] sm:text-base">
              <p>
                {hindi
                  ? "माँ बगलामुखी को दस महाविद्याओं में आठवीं महाविद्या के रूप में पूजा जाता है। उनकी उपासना भारतीय तांत्रिक और आध्यात्मिक परंपराओं में विशेष स्थान रखती है।"
                  : "Maa Baglamukhi is worshipped as the eighth of the ten Mahavidyas. Her worship holds a distinctive place in Indian Tantric and spiritual traditions."}
              </p>

              <p>
                {hindi
                  ? "माँ को पीताम्बरा देवी के नाम से भी जाना जाता है। पीला रंग उनकी उपासना और धार्मिक परंपराओं से विशेष रूप से जुड़ा हुआ है।"
                  : "She is also known as Pitambara Devi. The colour yellow has a special association with her worship and devotional traditions."}
              </p>

              <p>
                {hindi
                  ? "इस पेज के माध्यम से आप माँ बगलामुखी से जुड़ी पूजा, हवन और आध्यात्मिक परंपराओं की जानकारी प्राप्त कर सकते हैं।"
                  : "Through this website, you can explore information about pooja, havan and spiritual traditions associated with Maa Baglamukhi."}
              </p>
            </div>

            <Link
              href="/pooja-havan"
              className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#d6ad62] px-7 py-3 text-sm font-bold text-[#17110d] transition hover:bg-[#f0d18e]"
            >
              {hindi ? "पूजा एवं हवन देखें" : "Explore Pooja & Havan"}
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </section>

        {/* FEATURES */}
        <section className="border-y border-[#d6ad62]/15 bg-[#17110d]">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-8 sm:py-20">
            <SectionHeading
              eyebrow={hindi ? "आध्यात्मिक महत्व" : "SPIRITUAL SIGNIFICANCE"}
              title={
                hindi
                  ? "माँ की उपासना से जुड़ी परंपराएँ"
                  : "Traditions of Maa's Worship"
              }
              description={
                hindi
                  ? "माँ बगलामुखी की उपासना से जुड़ी विभिन्न धार्मिक और आध्यात्मिक परंपराओं को जानें।"
                  : "Explore the devotional and spiritual traditions associated with Maa Baglamukhi."
              }
            />

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
              {features.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#d6ad62]/20 bg-[#100904] p-7 text-center transition hover:-translate-y-1 hover:border-[#d6ad62]/50"
                  >
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#d6ad62]/10">
                      <Icon size={25} className="text-[#e6c27d]" />
                    </div>

                    <h3 className="mt-5 font-[var(--font-playfair)] text-xl text-[#f3e4ca]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-[#a99a83]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-5xl px-4 py-16 text-center sm:px-8 sm:py-20">
          <Flower2 size={32} className="mx-auto text-[#d6ad62]" />

          <h2 className="mt-5 font-[var(--font-playfair)] text-3xl text-[#f3e4ca] sm:text-4xl">
            {hindi
              ? "पूजा एवं हवन की जानकारी प्राप्त करें"
              : "Explore Pooja & Havan Services"}
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#a99a83]">
            {hindi
              ? "विभिन्न धार्मिक अनुष्ठानों के बारे में जानने के लिए आगे बढ़ें।"
              : "Continue to discover information about different devotional rituals."}
          </p>

          <Link
            href="/pooja-havan"
            className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#d6ad62] px-7 py-3.5 text-sm font-bold text-[#17110d] hover:bg-[#f0d18e]"
          >
            {t.learnMore}
            <ArrowRight size={17} />
          </Link>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
