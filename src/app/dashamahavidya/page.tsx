
"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Flower2,
  Sparkles,
  ShieldCheck,
  Sun,
  Star,
  ChevronRight,
} from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SectionHeading from "@/components/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";

const mahavidyas = [
  {
    en: "Maa Kali",
    hi: "माँ काली",
    subtitleEn: "The Power of Time",
    subtitleHi: "काल की अधिष्ठात्री शक्ति",
    descriptionEn:
      "The divine form associated with time, transformation, courage and spiritual power.",
    descriptionHi:
      "समय, परिवर्तन, साहस और आध्यात्मिक शक्ति से जुड़ा दिव्य स्वरूप।",
    image: "/images/kali.jpg",
  },
  {
    en: "Maa Tara",
    hi: "माँ तारा",
    subtitleEn: "The Divine Guide",
    subtitleHi: "दिव्य मार्गदर्शिका",
    descriptionEn:
      "A revered form associated with compassion, guidance, wisdom and protection.",
    descriptionHi:
      "करुणा, मार्गदर्शन, ज्ञान और संरक्षण से जुड़ा पूजनीय स्वरूप।",
    image: "/images/tara.jpg",
  },
  {
    en: "Maa Tripura Sundari",
    hi: "माँ त्रिपुर सुंदरी",
    subtitleEn: "The Beauty of the Three Worlds",
    subtitleHi: "त्रिलोक की परम सुंदरी",
    descriptionEn:
      "The divine form associated with beauty, harmony, bliss and supreme consciousness.",
    descriptionHi:
      "सौंदर्य, सामंजस्य, आनंद और परम चेतना से जुड़ा दिव्य स्वरूप।",
    image: "/images/tripura-sundari.jpg",
  },
  {
    en: "Maa Bhuvaneshwari",
    hi: "माँ भुवनेश्वरी",
    subtitleEn: "The Queen of the Universe",
    subtitleHi: "समस्त ब्रह्मांड की अधिष्ठात्री",
    descriptionEn:
      "The divine mother associated with the universe, cosmic space and creation.",
    descriptionHi:
      "ब्रह्मांड, आकाश और सृष्टि के विस्तार से जुड़ा दिव्य स्वरूप।",
    image: "/images/Bhuvaneshwari.jpg",
  },
  {
    en: "Maa Bhairavi",
    hi: "माँ भैरवी",
    subtitleEn: "The Power of Transformation",
    subtitleHi: "परिवर्तन की दिव्य शक्ति",
    descriptionEn:
      "A powerful form representing spiritual discipline, devotion and divine energy.",
    descriptionHi:
      "आध्यात्मिक अनुशासन, भक्ति और दिव्य ऊर्जा का शक्तिशाली स्वरूप।",
    image: "/images/Bhairavi.jpg",
  },
  {
    en: "Maa Chhinnamasta",
    hi: "माँ छिन्नमस्ता",
    subtitleEn: "The Power of Self-Sacrifice",
    subtitleHi: "आत्मबलिदान की शक्ति",
    descriptionEn:
      "A symbolic form representing sacrifice, transformation and spiritual awareness.",
    descriptionHi:
      "त्याग, परिवर्तन और आध्यात्मिक चेतना का प्रतीकात्मक स्वरूप।",
    image: "/images/Chhinnamasta.jpg",
  },
  {
    en: "Maa Dhumavati",
    hi: "माँ धूमावती",
    subtitleEn: "The Wisdom Beyond Appearances",
    subtitleHi: "गहन आध्यात्मिक ज्ञान",
    descriptionEn:
      "A form associated with wisdom, detachment and understanding life's deeper realities.",
    descriptionHi:
      "ज्ञान, वैराग्य और जीवन की गहरी वास्तविकताओं को समझने से जुड़ा स्वरूप।",
    image: "/images/Dhumavati.jpg",
  },
  {
    en: "Maa Baglamukhi",
    hi: "माँ बगलामुखी",
    subtitleEn: "The Divine Power of Stambhan",
    subtitleHi: "स्तंभन शक्ति की अधिष्ठात्री",
    descriptionEn:
      "A revered Mahavidya associated with the power of stillness, protection and victory.",
    descriptionHi:
      "स्तंभन शक्ति, संरक्षण और विजय से जुड़ी पूजनीय महाविद्या।",
    image: "/images/Baglamukhi.jpg",
  },
  {
    en: "Maa Matangi",
    hi: "माँ मातंगी",
    subtitleEn: "The Goddess of Knowledge",
    subtitleHi: "ज्ञान और कला की देवी",
    descriptionEn:
      "The divine form associated with knowledge, expression, music and the arts.",
    descriptionHi:
      "ज्ञान, अभिव्यक्ति, संगीत और कला से जुड़ा दिव्य स्वरूप।",
    image: "/images/Matangi.jpg",
  },
  {
    en: "Maa Kamala",
    hi: "माँ कमला",
    subtitleEn: "The Goddess of Prosperity",
    subtitleHi: "समृद्धि और वैभव की देवी",
    descriptionEn:
      "The divine form associated with prosperity, abundance, fortune and auspiciousness.",
    descriptionHi:
      "समृद्धि, वैभव, सौभाग्य और मंगल से जुड़ा दिव्य स्वरूप।",
    image: "/images/Kamala.jpg",
  },
];

export default function DashamahavidyaPage() {
  const { lang } = useLanguage();
  const hindi = lang === "hi";

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#100904] text-[#f3e4ca]">
      <Header />

      <main>
        {/* HERO SECTION */}
        <section className="relative isolate overflow-hidden border-b border-[#d6ad62]/20">
          <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_50%_0%,rgba(214,173,98,0.20),transparent_60%)]" />

          <div className="absolute -left-32 top-20 -z-10 h-72 w-72 rounded-full bg-[#a56a25]/10 blur-[100px]" />
          <div className="absolute -right-32 bottom-0 -z-10 h-80 w-80 rounded-full bg-[#d6ad62]/10 blur-[110px]" />

          <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-16">
            <div className="mx-auto max-w-4xl text-center">
              <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-full border border-[#d6ad62]/50 bg-gradient-to-br from-[#d6ad62]/20 to-transparent shadow-[0_0_55px_rgba(214,173,98,0.13)]">
                <Flower2
                  size={38}
                  strokeWidth={1.2}
                  className="text-[#e6c27d]"
                />
              </div>

              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d6ad62]/30 bg-[#d6ad62]/10 px-4 py-2">
                <Sparkles size={14} className="text-[#e6c27d]" />
                <span className="text-[10px] font-semibold tracking-[0.24em] text-[#e6c27d] sm:text-xs">
                  {hindi
                    ? "दिव्य शक्ति के दस स्वरूप"
                    : "TEN FORMS OF DIVINE WISDOM"}
                </span>
              </div>

              <h1 className="font-[var(--font-playfair)] text-4xl font-semibold leading-tight text-[#f3e4ca] sm:text-6xl lg:text-7xl">
                {hindi ? "दशमहाविद्या" : "Dashamahavidya"}
              </h1>

              <div className="mx-auto mt-6 flex items-center justify-center gap-3">
                <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#d6ad62]" />
                <Star size={13} className="fill-[#d6ad62] text-[#d6ad62]" />
                <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#d6ad62]" />
              </div>

              <p className="mx-auto mt-6 max-w-3xl text-sm leading-8 text-[#b9a88f] sm:text-base sm:leading-9">
                {hindi
                  ? "दशमहाविद्या देवी के दस दिव्य स्वरूपों की उपासना परंपरा है। प्रत्येक स्वरूप अपने विशिष्ट आध्यात्मिक महत्व, शक्ति और प्रतीकात्मक स्वरूप के लिए जाना जाता है।"
                  : "The Dashamahavidya tradition represents ten divine forms of the Goddess. Each form holds its own spiritual significance, divine power and symbolism in the Shakta tradition."}
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#mahavidya-list"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#d6ad62] px-7 py-3 text-sm font-bold text-[#17110d] shadow-lg shadow-[#d6ad62]/10 transition hover:-translate-y-1 hover:bg-[#f0d18e]"
                >
                  {hindi ? "दस स्वरूप देखें" : "Explore Ten Forms"}
                  <ArrowRight size={17} />
                </a>

                <Link
                  href="/pooja-havan"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#d6ad62]/35 bg-[#d6ad62]/5 px-7 py-3 text-sm font-semibold text-[#e6c27d] transition hover:-translate-y-1 hover:border-[#d6ad62] hover:bg-[#d6ad62]/10"
                >
                  {hindi ? "पूजा एवं हवन" : "Pooja & Havan"}
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>

            {/* HERO HIGHLIGHTS */}
            <div className="mx-auto mt-14 grid max-w-3xl grid-cols-3 divide-x divide-[#d6ad62]/20 rounded-2xl border border-[#d6ad62]/20 bg-[#17110d]/75 px-2 py-5 backdrop-blur sm:mt-16 sm:px-8 sm:py-7">
              {[
                {
                  number: "10",
                  en: "Divine Forms",
                  hi: "दिव्य स्वरूप",
                },
                {
                  number: "Shakti",
                  en: "Divine Energy",
                  hi: "दिव्य शक्ति",
                },
                {
                  number: "Wisdom",
                  en: "Spiritual Wisdom",
                  hi: "आध्यात्मिक ज्ञान",
                },
              ].map((item) => (
                <div key={item.number} className="px-2 text-center">
                  <p className="font-[var(--font-playfair)] text-lg font-semibold text-[#e6c27d] sm:text-2xl">
                    {item.number}
                  </p>
                  <p className="mt-2 text-[10px] text-[#a99a83] sm:text-xs">
                    {hindi ? item.hi : item.en}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <SectionHeading
              eyebrow={hindi ? "शक्ति की उपासना" : "DIVINE FEMININE POWER"}
              title={
                hindi
                  ? "देवी के दस महाविद्या स्वरूप"
                  : "Ten Sacred Forms of the Goddess"
              }
              description={
                hindi
                  ? "इन दस स्वरूपों को भारतीय आध्यात्मिक और शाक्त परंपराओं में विशेष स्थान प्राप्त है। प्रत्येक महाविद्या अपने अनूठे स्वरूप और महत्व को दर्शाती हैं।"
                  : "These ten forms hold a special place in Indian spiritual and Shakta traditions. Each Mahavidya represents a distinct aspect of divine wisdom and energy."
              }
            />
          </div>

          <div className="mx-auto mt-10 flex max-w-4xl items-center gap-4 rounded-2xl border border-[#d6ad62]/15 bg-gradient-to-r from-[#d6ad62]/10 via-[#17110d] to-[#d6ad62]/5 p-5 sm:p-7">
            <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#d6ad62]/25 bg-[#d6ad62]/10 sm:flex">
              <Sun size={28} className="text-[#d6ad62]" />
            </div>

            <div>
              <h2 className="font-[var(--font-playfair)] text-lg font-semibold text-[#e6c27d] sm:text-xl">
                {hindi ? "दिव्य ज्ञान और शक्ति का संगम" : "A Journey of Divine Wisdom"}
              </h2>
              <p className="mt-2 text-xs leading-7 text-[#a99a83] sm:text-sm">
                {hindi
                  ? "दशमहाविद्या के प्रत्येक स्वरूप को श्रद्धा और भक्ति के साथ समझना आध्यात्मिक परंपरा का एक महत्वपूर्ण भाग है।"
                  : "Discover the symbolism and spiritual significance of each form through the timeless traditions of Shakti worship."}
              </p>
            </div>
          </div>
        </section>

        {/* MAHAVIDYA CARDS */}
        <section
          id="mahavidya-list"
          className="relative border-y border-[#d6ad62]/10 bg-[#130c07] py-16 sm:py-20"
        >
          <div className="pointer-events-none absolute left-0 top-0 h-80 w-80 rounded-full bg-[#d6ad62]/5 blur-[110px]" />
          <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#a56a25]/5 blur-[110px]" />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-8">
            <div className="mb-9 flex flex-col justify-between gap-4 sm:mb-12 sm:flex-row sm:items-end">
              <div>
                <p className="mb-3 text-[10px] font-bold tracking-[0.25em] text-[#d6ad62] sm:text-xs">
                  {hindi ? "दस दिव्य स्वरूप" : "THE TEN MAHAVIDYAS"}
                </p>
                <h2 className="font-[var(--font-playfair)] text-2xl font-semibold text-[#f3e4ca] sm:text-4xl">
                  {hindi ? "महाविद्याओं का परिचय" : "Discover Each Mahavidya"}
                </h2>
              </div>

              <p className="max-w-sm text-xs leading-7 text-[#8f7c60] sm:text-sm">
                {hindi
                  ? "प्रत्येक स्वरूप की अपनी विशेषता और आध्यात्मिक महत्ता है।"
                  : "Each divine form carries its own symbolism and spiritual significance."}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {mahavidyas.map((item, index) => {
                const title = hindi ? item.hi : item.en;
                const subtitle = hindi ? item.subtitleHi : item.subtitleEn;
                const description = hindi
                  ? item.descriptionHi
                  : item.descriptionEn;

                return (
                  <article
                    key={item.en}
                    className="group relative overflow-hidden rounded-2xl border border-[#d6ad62]/20 bg-[#1b130d] transition-all duration-500 hover:-translate-y-2 hover:border-[#d6ad62]/60 hover:shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
                  >
                    {/* IMAGE */}
                    <div className="relative aspect-[16/11] overflow-hidden bg-[#24190f]">
                      <img
                        src={item.image}
                        alt={title}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-[#100904] via-[#100904]/10 to-transparent opacity-90" />

                      <div className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#e6c27d]/50 bg-[#100904]/85 text-sm font-semibold text-[#e6c27d] shadow-lg backdrop-blur">
                        {String(index + 1).padStart(2, "0")}
                      </div>

                      <div className="absolute right-4 top-4 rounded-full border border-[#e6c27d]/30 bg-[#100904]/75 p-2 text-[#e6c27d] backdrop-blur">
                        <Flower2 size={17} />
                      </div>

                      <div className="absolute bottom-4 left-5 right-5">
                        <p className="mb-2 text-[9px] font-bold tracking-[0.22em] text-[#e6c27d] sm:text-[10px]">
                          {hindi ? "दिव्य महाविद्या" : "DIVINE MAHAVIDYA"}
                        </p>
                        <h3 className="font-[var(--font-playfair)] text-xl font-semibold text-white drop-shadow-lg sm:text-2xl">
                          {title}
                        </h3>
                      </div>
                    </div>

                    {/* CARD CONTENT */}
                    <div className="p-5 sm:p-6">
                      <p className="flex items-center gap-2 text-[10px] font-semibold tracking-wide text-[#d6ad62] sm:text-xs">
                        <Sparkles size={13} />
                        {subtitle}
                      </p>

                      <p className="mt-4 min-h-[72px] text-xs leading-7 text-[#a99a83] sm:text-sm">
                        {description}
                      </p>

                      <div className="my-5 h-px bg-gradient-to-r from-[#d6ad62]/30 via-[#d6ad62]/10 to-transparent" />

                      {item.en === "Maa Baglamukhi" ? (
                        <Link
                          href="/about"
                          className="inline-flex min-h-10 items-center gap-2 text-xs font-bold text-[#e6c27d] transition-all hover:gap-3 hover:text-[#f0d18e] sm:text-sm"
                        >
                          {hindi ? "माँ बगलामुखी के बारे में जानें" : "Discover Maa Baglamukhi"}
                          <ArrowRight size={16} />
                        </Link>
                      ) : (
                        <div className="flex items-center justify-between text-[10px] text-[#8f7c60] sm:text-xs">
                          <span className="flex items-center gap-2">
                            <ShieldCheck size={14} className="text-[#d6ad62]" />
                            {hindi ? "दशमहाविद्या स्वरूप" : "Mahavidya Form"}
                          </span>
                          <ChevronRight
                            size={16}
                            className="text-[#d6ad62]/60 transition-transform group-hover:translate-x-1"
                          />
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* BAGLAMUKHI CTA */}
        <section className="relative overflow-hidden border-b border-[#d6ad62]/15 bg-[#17110d]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(214,173,98,0.12),transparent_65%)]" />

          <div className="relative mx-auto max-w-5xl px-4 py-16 text-center sm:px-8 sm:py-24">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#d6ad62]/40 bg-[#d6ad62]/10 shadow-[0_0_45px_rgba(214,173,98,0.10)]">
              <Flower2 size={32} className="text-[#e6c27d]" />
            </div>

            <p className="mt-6 text-[10px] font-bold tracking-[0.25em] text-[#d6ad62] sm:text-xs">
              {hindi ? "माँ पीताम्बरा की कृपा" : "DIVINE GRACE OF MAA PITAMBARA"}
            </p>

            <h2 className="mt-4 font-[var(--font-playfair)] text-3xl font-semibold leading-tight text-[#f3e4ca] sm:text-5xl">
              {hindi
                ? "माँ बगलामुखी की पूजा एवं हवन"
                : "Maa Baglamukhi Pooja & Havan"}
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-xs leading-8 text-[#a99a83] sm:text-sm">
              {hindi
                ? "माँ बगलामुखी से जुड़ी पूजा, हवन और धार्मिक अनुष्ठानों की जानकारी प्राप्त करें।"
                : "Explore information about pooja, havan and traditional spiritual rituals associated with Maa Baglamukhi."}
            </p>

            <Link
              href="/pooja-havan"
              className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-full bg-gradient-to-r from-[#d6ad62] to-[#f0d18e] px-8 py-3.5 text-sm font-bold text-[#17110d] shadow-xl shadow-[#d6ad62]/10 transition duration-300 hover:-translate-y-1 hover:shadow-[#d6ad62]/20"
            >
              {hindi ? "पूजा एवं हवन देखें" : "Explore Pooja & Havan"}
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
