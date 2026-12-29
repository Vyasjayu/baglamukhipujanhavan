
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
  Crown,
  Heart,
  BookOpen,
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
      "Maa Kali represents the eternal power of time, transformation and liberation. She symbolizes the destruction of ignorance, fear and negative forces, guiding devotees towards courage, spiritual awakening and the realization of ultimate truth. Her fierce form reminds us that change is inevitable and divine power exists beyond all limitations.",
    descriptionHi:
      "माँ काली समय, परिवर्तन और मोक्ष की शाश्वत शक्ति का प्रतीक हैं। उनका स्वरूप अज्ञान, भय और नकारात्मक शक्तियों के विनाश का संदेश देता है। वे भक्तों को साहस, आध्यात्मिक जागृति और परम सत्य की अनुभूति की ओर प्रेरित करती हैं। उनका दिव्य स्वरूप हमें जीवन में परिवर्तन को स्वीकार करने और अपनी आंतरिक शक्ति पहचानने की प्रेरणा देता है।",
    image: "/images/kali.jpg",
  },
  {
    en: "Maa Tara",
    hi: "माँ तारा",
    subtitleEn: "The Divine Guide",
    subtitleHi: "दिव्य मार्गदर्शिका",
    descriptionEn:
      "Maa Tara is worshipped as the compassionate divine guide who leads devotees through difficulties towards wisdom and spiritual understanding. Her name signifies the one who helps beings cross the ocean of worldly existence. She represents compassion, protection, knowledge and divine guidance, inspiring seekers to move forward with faith and confidence.",
    descriptionHi:
      "माँ तारा करुणा, संरक्षण और दिव्य मार्गदर्शन की अधिष्ठात्री देवी मानी जाती हैं। उनका स्वरूप भक्तों को कठिनाइयों से पार ले जाकर ज्ञान और आध्यात्मिक समझ की ओर प्रेरित करता है। तारा का अर्थ है तारने वाली अर्थात संसार रूपी सागर से पार लगाने वाली शक्ति। उनकी उपासना में श्रद्धा, विश्वास, करुणा और ज्ञान का विशेष महत्व है।",
    image: "/images/tara.jpg",
  },
  {
    en: "Maa Tripura Sundari",
    hi: "माँ त्रिपुर सुंदरी",
    subtitleEn: "The Beauty of the Three Worlds",
    subtitleHi: "त्रिलोक की परम सुंदरी",
    descriptionEn:
      "Maa Tripura Sundari represents supreme beauty, divine bliss, harmony and the highest state of consciousness. She is revered as the embodiment of the graceful and creative power of the universe. Her form symbolizes the unity of spiritual wisdom and worldly harmony, reminding devotees that true beauty comes from inner purity, devotion and awareness of the divine.",
    descriptionHi:
      "माँ त्रिपुर सुंदरी परम सौंदर्य, दिव्य आनंद, सामंजस्य और सर्वोच्च चेतना का स्वरूप हैं। उन्हें ब्रह्मांड की सृजनात्मक एवं सौम्य शक्ति के रूप में पूजा जाता है। उनका दिव्य स्वरूप आध्यात्मिक ज्ञान और सांसारिक संतुलन के सुंदर संगम को दर्शाता है। उनकी उपासना आंतरिक पवित्रता, भक्ति और दिव्य चेतना के महत्व को समझने की प्रेरणा देती है।",
    image: "/images/tripura-sundari.jpg",
  },
  {
    en: "Maa Bhuvaneshwari",
    hi: "माँ भुवनेश्वरी",
    subtitleEn: "The Queen of the Universe",
    subtitleHi: "समस्त ब्रह्मांड की अधिष्ठात्री",
    descriptionEn:
      "Maa Bhuvaneshwari is revered as the divine mother who presides over the universe and cosmic space. Her name reflects her connection with all worlds and the infinite expanse of creation. She represents nurturing energy, compassion, abundance and the vastness of existence. Her divine form reminds devotees that the entire universe is held within the grace of the Supreme Mother.",
    descriptionHi:
      "माँ भुवनेश्वरी समस्त ब्रह्मांड और सृष्टि के विस्तार की अधिष्ठात्री देवी मानी जाती हैं। उनका नाम ही भुवनों अर्थात समस्त लोकों की स्वामिनी होने का भाव प्रकट करता है। वे मातृत्व, करुणा, पालन-पोषण और अनंत आकाश की शक्ति का प्रतीक हैं। उनका स्वरूप यह संदेश देता है कि संपूर्ण सृष्टि परम शक्ति की दिव्य चेतना में समाहित है।",
    image: "/images/Bhuvaneshwari.jpg",
  },
  {
    en: "Maa Bhairavi",
    hi: "माँ भैरवी",
    subtitleEn: "The Power of Transformation",
    subtitleHi: "परिवर्तन की दिव्य शक्ति",
    descriptionEn:
      "Maa Bhairavi represents intense divine energy, spiritual discipline and the transformative power of devotion. Her fierce yet compassionate form inspires seekers to overcome fear, ignorance and inner weaknesses. She symbolizes determination, courage and the strength required for spiritual growth. Her worship is associated with dedication, self-discipline and unwavering faith in the Divine Mother.",
    descriptionHi:
      "माँ भैरवी तीव्र दिव्य ऊर्जा, आध्यात्मिक अनुशासन और परिवर्तन की शक्ति का स्वरूप हैं। उनका उग्र किंतु करुणामयी स्वरूप साधकों को भय, अज्ञान और आंतरिक दुर्बलताओं पर विजय पाने की प्रेरणा देता है। वे दृढ़ संकल्प, साहस और आध्यात्मिक उन्नति के लिए आवश्यक आत्मबल का प्रतीक हैं। उनकी उपासना में समर्पण, साधना और अटूट श्रद्धा का विशेष महत्व है।",
    image: "/images/Bhairavi.jpg",
  },
  {
    en: "Maa Chhinnamasta",
    hi: "माँ छिन्नमस्ता",
    subtitleEn: "The Power of Self-Sacrifice",
    subtitleHi: "आत्मबलिदान की शक्ति",
    descriptionEn:
      "Maa Chhinnamasta is one of the most profound and symbolic forms of the Divine Mother. Her appearance represents self-sacrifice, control over desires, the cycle of life and death, and the transcendence of ego. She teaches that spiritual awakening requires courage, awareness and freedom from attachment. Her form is a reminder of the deeper mysteries of creation and divine consciousness.",
    descriptionHi:
      "माँ छिन्नमस्ता आदिशक्ति का अत्यंत रहस्यमयी और प्रतीकात्मक स्वरूप हैं। उनका दिव्य स्वरूप आत्मबलिदान, इच्छाओं पर नियंत्रण, जीवन-मृत्यु के चक्र और अहंकार से मुक्ति का संदेश देता है। वे साधक को साहस, आत्मबोध और मोह से ऊपर उठने की प्रेरणा देती हैं। उनका स्वरूप सृष्टि के गहन रहस्यों और परम चेतना की अनुभूति का प्रतीक माना जाता है।",
    image: "/images/Chhinnamasta.jpg",
  },
  {
    en: "Maa Dhumavati",
    hi: "माँ धूमावती",
    subtitleEn: "The Wisdom Beyond Appearances",
    subtitleHi: "गहन आध्यात्मिक ज्ञान",
    descriptionEn:
      "Maa Dhumavati represents the deeper wisdom hidden behind life's difficult experiences, impermanence and detachment. Her form teaches that truth is not always found in outward beauty or material abundance. She symbolizes patience, introspection, spiritual maturity and the ability to discover wisdom even in challenging circumstances. Her worship reminds seekers to look beyond appearances and understand the temporary nature of worldly existence.",
    descriptionHi:
      "माँ धूमावती जीवन के कठिन अनुभवों, नश्वरता और वैराग्य के पीछे छिपे गहन आध्यात्मिक ज्ञान का प्रतीक हैं। उनका स्वरूप यह सिखाता है कि सत्य केवल बाहरी सुंदरता या सांसारिक वैभव में नहीं मिलता। वे धैर्य, आत्मचिंतन, आध्यात्मिक परिपक्वता और विपरीत परिस्थितियों में भी ज्ञान प्राप्त करने की प्रेरणा देती हैं। उनकी उपासना साधक को बाहरी आकर्षण से परे जीवन की वास्तविकता समझने का संदेश देती है।",
    image: "/images/Dhumavati.jpg",
  },
  {
    en: "Maa Baglamukhi",
    hi: "माँ बगलामुखी",
    subtitleEn: "The Divine Power of Stambhan",
    subtitleHi: "स्तंभन शक्ति की अधिष्ठात्री",
    descriptionEn:
      "Maa Baglamukhi, also known as Maa Pitambara, is the eighth Mahavidya and is revered for her extraordinary power of Stambhan. Her divine energy symbolizes the ability to bring harmful actions, negative influences and uncontrolled speech to stillness. She is worshipped for protection, courage, clarity, victory over adversity and inner strength. Her yellow attire represents auspiciousness, spiritual radiance and the sacred Pitambara tradition. Devotees approach Maa Baglamukhi with faith and devotion for divine guidance and protection.",
    descriptionHi:
      "माँ बगलामुखी, जिन्हें माँ पीताम्बरा के नाम से भी जाना जाता है, दशमहाविद्याओं में आठवीं महाविद्या हैं। वे अपनी अद्भुत स्तंभन शक्ति के लिए विशेष रूप से पूजनीय हैं। उनकी दिव्य शक्ति हानिकारक गतिविधियों, नकारात्मक प्रभावों और अनियंत्रित वाणी को नियंत्रित करने का प्रतीक है। उनकी उपासना संरक्षण, साहस, स्पष्टता, विपरीत परिस्थितियों पर विजय और आंतरिक शक्ति के लिए की जाती है। उनका पीतवर्ण स्वरूप मंगल, आध्यात्मिक तेज और पीताम्बरा परंपरा का प्रतीक है। भक्त श्रद्धा और भक्ति के साथ माँ का आशीर्वाद एवं संरक्षण प्राप्त करने की कामना करते हैं।",
    image: "/images/baglamukhi.jpg",
    featured: true,
  },
  {
    en: "Maa Matangi",
    hi: "माँ मातंगी",
    subtitleEn: "The Goddess of Knowledge",
    subtitleHi: "ज्ञान और कला की देवी",
    descriptionEn:
      "Maa Matangi represents divine knowledge, wisdom, music, speech and artistic expression. She is revered as the goddess who blesses devotees with creativity, eloquence, learning and refined understanding. Her association with music and the veena symbolizes the harmony of knowledge and artistic discipline. Her worship inspires seekers to use their words, talents and knowledge with awareness, humility and devotion.",
    descriptionHi:
      "माँ मातंगी ज्ञान, बुद्धि, संगीत, वाणी और कलात्मक अभिव्यक्ति की अधिष्ठात्री देवी मानी जाती हैं। वे भक्तों को रचनात्मकता, मधुर वाणी, विद्या और गहन समझ का आशीर्वाद प्रदान करने वाली शक्ति हैं। वीणा और संगीत से उनका संबंध ज्ञान तथा कला के सामंजस्य को दर्शाता है। उनकी उपासना साधक को अपनी वाणी, प्रतिभा और ज्ञान का उपयोग विनम्रता, जागरूकता और भक्ति के साथ करने की प्रेरणा देती है।",
    image: "/images/Matangi.jpg",
  },
  {
    en: "Maa Kamala",
    hi: "माँ कमला",
    subtitleEn: "The Goddess of Prosperity",
    subtitleHi: "समृद्धि और वैभव की देवी",
    descriptionEn:
      "Maa Kamala is the tenth Mahavidya and represents prosperity, abundance, fortune and auspiciousness. She is closely associated with the divine grace of Goddess Lakshmi and the lotus, which symbolizes purity, beauty and spiritual abundance. Her form reminds devotees that true prosperity includes not only material well-being but also generosity, gratitude, harmony and inner fulfillment. Her worship is associated with the aspiration for a balanced and meaningful life.",
    descriptionHi:
      "माँ कमला दशमहाविद्याओं में दसवीं महाविद्या हैं और समृद्धि, वैभव, सौभाग्य तथा मंगल की अधिष्ठात्री मानी जाती हैं। उनका संबंध माँ लक्ष्मी की दिव्य कृपा और कमल पुष्प से जुड़ा है, जो पवित्रता, सौंदर्य और आध्यात्मिक समृद्धि का प्रतीक है। उनका स्वरूप यह संदेश देता है कि सच्ची समृद्धि केवल धन-संपत्ति तक सीमित नहीं, बल्कि उदारता, कृतज्ञता, सामंजस्य और आंतरिक संतोष में भी निहित है। उनकी उपासना संतुलित और सार्थक जीवन की मंगलकामना से जुड़ी है।",
    image: "/images/Kamala.jpg",
  },
];

export default function DashamahavidyaPage() {
  const { lang } = useLanguage();
  const hindi = lang === "hi";

  return (
    <div className="relative isolate min-h-screen overflow-x-hidden bg-[#160c06] text-[#f3e4ca]">
      {/* FIXED BACKGROUND IMAGE */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div
          className="absolute -inset-[6%] bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/templebg.jpg')",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center center",
            backgroundSize: "cover",
            filter: "brightness(0.82) contrast(1.08) saturate(0.95)",
            animation: "mahavidyaBackground 100s ease-in-out infinite alternate",
            willChange: "transform",
          }}
        />

        {/* Dark warm overlay */}
        <div className="absolute inset-0 bg-[#160c06]/55" />

        {/* Golden ambient light */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(214,173,98,0.12),transparent_60%)]" />

        {/* Soft vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(10,5,2,0.30)_100%)]" />

        {/* Bottom depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#160c06]/10 via-transparent to-[#160c06]/40" />
      </div>

      <style jsx global>{`
        @keyframes mahavidyaBackground {
          0% {
            transform: scale(1.04);
          }
          50% {
            transform: scale(1.09);
          }
          100% {
            transform: scale(1.13);
          }
        }

        html {
          scroll-behavior: smooth;
        }

        @media (prefers-reduced-motion: reduce) {
          .mahavidya-motion {
            animation: none !important;
          }
        }
      `}</style>

      <Header />

      <main>
        {/* HERO */}
        <section className="relative isolate overflow-hidden border-b border-[#d6ad62]/20">
          <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_50%_0%,rgba(214,173,98,0.18),transparent_62%)]" />
          <div className="absolute -left-32 top-20 -z-10 h-80 w-80 rounded-full bg-[#a56a25]/10 blur-[110px]" />
          <div className="absolute -right-32 bottom-0 -z-10 h-96 w-96 rounded-full bg-[#d6ad62]/10 blur-[120px]" />

          <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-20">
            <div className="mx-auto max-w-4xl text-center">
              <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-full border border-[#d6ad62]/50 bg-gradient-to-br from-[#d6ad62]/20 to-transparent shadow-[0_0_55px_rgba(214,173,98,0.15)]">
                <Flower2 size={38} strokeWidth={1.2} className="text-[#e6c27d]" />
              </div>

              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d6ad62]/30 bg-[#d6ad62]/10 px-4 py-2">
                <Sparkles size={14} className="text-[#e6c27d]" />
                <span className="text-[10px] font-semibold tracking-[0.22em] text-[#e6c27d] sm:text-xs">
                  {hindi ? "दिव्य शक्ति के दस स्वरूप" : "TEN FORMS OF DIVINE WISDOM"}
                </span>
              </div>

              <h1 className="font-[var(--font-playfair)] text-4xl font-semibold leading-tight text-[#f3e4ca] sm:text-6xl lg:text-7xl">
                {hindi ? "दशमहाविद्या" : "Dashamahavidya"}
              </h1>

              <p className="mt-3 font-[var(--font-playfair)] text-lg text-[#d6ad62] sm:text-2xl">
                {hindi
                  ? "आदिशक्ति के दस दिव्य स्वरूप"
                  : "Ten Divine Manifestations of Adi Shakti"}
              </p>

              <div className="mx-auto mt-7 flex items-center justify-center gap-3">
                <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#d6ad62]" />
                <Star size={13} className="fill-[#d6ad62] text-[#d6ad62]" />
                <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#d6ad62]" />
              </div>

              <p className="mx-auto mt-7 max-w-3xl text-sm leading-8 text-[#c4b397] sm:text-base sm:leading-9">
                {hindi
                  ? "दशमहाविद्या शाक्त परंपरा में आदिशक्ति के दस दिव्य स्वरूपों की उपासना का महत्वपूर्ण आधार है। प्रत्येक महाविद्या अपने विशिष्ट स्वरूप, प्रतीक, आध्यात्मिक महत्व और दिव्य ऊर्जा के माध्यम से जीवन को समझने की एक अलग दृष्टि प्रदान करती हैं। आइए, श्रद्धा और भक्ति के साथ इन दस स्वरूपों के बारे में जानें।"
                  : "The Dashamahavidya tradition celebrates ten divine manifestations of the Supreme Goddess. Each Mahavidya represents a distinct expression of divine energy, spiritual wisdom and sacred symbolism. Explore their stories and significance through this journey into the timeless traditions of Shakti worship."}
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#mahavidya-list"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-gradient-to-r from-[#d6ad62] to-[#f0d18e] px-7 py-3 text-sm font-bold text-[#17110d] shadow-lg shadow-[#d6ad62]/15 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  {hindi ? "दस स्वरूपों के दर्शन करें" : "Explore Ten Forms"}
                  <ArrowRight size={17} />
                </a>

                <Link
                  href="/pooja-havan"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#d6ad62]/35 bg-[#160c06]/55 px-7 py-3 text-sm font-semibold text-[#e6c27d] backdrop-blur-sm transition hover:-translate-y-1 hover:border-[#d6ad62] hover:bg-[#d6ad62]/10"
                >
                  {hindi ? "पूजा एवं हवन" : "Pooja & Havan"}
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>

            {/* HIGHLIGHTS */}
            <div className="mx-auto mt-14 grid max-w-4xl grid-cols-3 divide-x divide-[#d6ad62]/20 rounded-2xl border border-[#d6ad62]/20 bg-[#17110d]/85 px-2 py-5 shadow-2xl shadow-black/30 backdrop-blur-md sm:mt-16 sm:px-8 sm:py-7">
              {[
                { number: "10", en: "Divine Forms", hi: "दिव्य स्वरूप" },
                { number: "Shakti", en: "Divine Energy", hi: "दिव्य शक्ति" },
                { number: "Wisdom", en: "Spiritual Wisdom", hi: "आध्यात्मिक ज्ञान" },
              ].map((item) => (
                <div key={item.number} className="px-2 text-center">
                  <p className="font-[var(--font-playfair)] text-base font-semibold text-[#e6c27d] sm:text-2xl">
                    {item.number}
                  </p>
                  <p className="mt-2 text-[9px] text-[#b9a88f] sm:text-xs">
                    {hindi ? item.hi : item.en}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="relative mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-20">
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
                  ? "भारतीय आध्यात्मिक और शाक्त परंपराओं में इन दस स्वरूपों का विशेष स्थान है। प्रत्येक महाविद्या अपने अनूठे स्वरूप और आध्यात्मिक महत्व के माध्यम से आदिशक्ति की अनंत महिमा को प्रकट करती हैं।"
                  : "The ten Mahavidyas hold a revered place in Indian spiritual and Shakta traditions. Each form reveals a distinct aspect of the infinite wisdom, compassion and power of the Divine Mother."
              }
            />
          </div>

          <div className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-3">
            {[
              {
                icon: Crown,
                titleEn: "Divine Power",
                titleHi: "दिव्य शक्ति",
                textEn: "Ten expressions of the Supreme Goddess.",
                textHi: "परम शक्ति के दस दिव्य स्वरूप।",
              },
              {
                icon: BookOpen,
                titleEn: "Ancient Wisdom",
                titleHi: "प्राचीन ज्ञान",
                textEn: "A sacred tradition of spiritual understanding.",
                textHi: "आध्यात्मिक ज्ञान की पावन परंपरा।",
              },
              {
                icon: Heart,
                titleEn: "Faith & Devotion",
                titleHi: "श्रद्धा और भक्ति",
                textEn: "A journey of devotion and inner reflection.",
                textHi: "भक्ति, श्रद्धा और आत्मचिंतन की यात्रा।",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.titleEn}
                  className="rounded-2xl border border-[#d6ad62]/20 bg-[#1b130d]/90 p-5 text-center shadow-lg shadow-black/15 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-[#d6ad62]/45"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#d6ad62]/25 bg-[#d6ad62]/10">
                    <Icon size={22} className="text-[#d6ad62]" />
                  </div>

                  <h3 className="mt-4 font-[var(--font-playfair)] text-lg font-semibold text-[#e6c27d]">
                    {hindi ? item.titleHi : item.titleEn}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-[#c0ad91]">
                    {hindi ? item.textHi : item.textEn}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mx-auto mt-8 flex max-w-5xl items-start gap-4 rounded-2xl border border-[#d6ad62]/20 bg-[#1b130d]/85 p-5 shadow-lg shadow-black/15 backdrop-blur-md sm:p-7">
            <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#d6ad62]/25 bg-[#d6ad62]/10 sm:flex">
              <Sun size={28} className="text-[#d6ad62]" />
            </div>

            <div>
              <h2 className="font-[var(--font-playfair)] text-lg font-semibold text-[#e6c27d] sm:text-xl">
                {hindi ? "दिव्य ज्ञान और शक्ति का संगम" : "A Journey of Divine Wisdom"}
              </h2>

              <p className="mt-2 text-xs leading-7 text-[#c0ad91] sm:text-sm">
                {hindi
                  ? "दशमहाविद्या के प्रत्येक स्वरूप को श्रद्धा और भक्ति के साथ समझना आध्यात्मिक परंपरा का एक महत्वपूर्ण भाग है। यहाँ दिया गया परिचय भक्तों को इन स्वरूपों के प्रतीकात्मक और आध्यात्मिक महत्व से परिचित कराने का एक सरल प्रयास है।"
                  : "Understanding each Mahavidya with reverence is an important part of the Shakta tradition. These introductions offer a simple way to explore their symbolism and spiritual significance."}
              </p>
            </div>
          </div>
        </section>

        {/* MAHAVIDYA CARDS */}
        <section
          id="mahavidya-list"
          className="relative isolate border-y border-[#d6ad62]/15 py-16 sm:py-20"
        >
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[#100904]/40" />
          <div className="pointer-events-none absolute left-0 top-0 -z-10 h-80 w-80 rounded-full bg-[#d6ad62]/5 blur-[110px]" />
          <div className="pointer-events-none absolute bottom-0 right-0 -z-10 h-80 w-80 rounded-full bg-[#a56a25]/5 blur-[110px]" />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-8">
            <div className="mb-9 flex flex-col justify-between gap-4 sm:mb-12 sm:flex-row sm:items-end">
              <div>
                <p className="mb-3 flex items-center gap-2 text-[10px] font-bold tracking-[0.25em] text-[#d6ad62] sm:text-xs">
                  <Sparkles size={14} />
                  {hindi ? "दस दिव्य स्वरूप" : "THE TEN MAHAVIDYAS"}
                </p>

                <h2 className="font-[var(--font-playfair)] text-2xl font-semibold text-[#f3e4ca] sm:text-4xl">
                  {hindi ? "महाविद्याओं का परिचय" : "Discover Each Mahavidya"}
                </h2>
              </div>

              <p className="max-w-sm text-xs leading-7 text-[#c0ad91] sm:text-sm">
                {hindi
                  ? "हर स्वरूप में छिपा है एक विशेष आध्यात्मिक संदेश।"
                  : "Every divine form carries a unique spiritual message and symbolism."}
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
                    className={`group relative flex flex-col overflow-hidden rounded-2xl border bg-[#1b130d]/95 shadow-xl shadow-black/20 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_22px_65px_rgba(0,0,0,0.45)] ${
                      item.featured
                        ? "border-[#d6ad62]/60 shadow-[0_0_35px_rgba(214,173,98,0.09)]"
                        : "border-[#d6ad62]/25 hover:border-[#d6ad62]/60"
                    }`}
                  >
                    {/* IMAGE */}
                    <div className="relative aspect-[16/11] overflow-hidden bg-[#24190f]">
                      <img
                        src={item.image}
                        alt={title}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-[#100904] via-[#100904]/20 to-[#100904]/5" />

                      <div className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#e6c27d]/50 bg-[#100904]/85 text-sm font-semibold text-[#e6c27d] shadow-lg backdrop-blur">
                        {String(index + 1).padStart(2, "0")}
                      </div>

                      <div className="absolute right-4 top-4 rounded-full border border-[#e6c27d]/30 bg-[#100904]/75 p-2 text-[#e6c27d] backdrop-blur">
                        <Flower2 size={17} />
                      </div>

                      {item.featured && (
                        <div className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-[#e6c27d]/50 bg-[#100904]/85 px-3 py-1.5 text-[9px] font-bold tracking-wider text-[#f0d18e] backdrop-blur">
                          <Star size={11} className="fill-current" />
                          {hindi ? "विशेष स्वरूप" : "FEATURED"}
                        </div>
                      )}

                      <div className="absolute bottom-4 left-5 right-5">
                        <p className="mb-2 text-[9px] font-bold tracking-[0.22em] text-[#e6c27d] sm:text-[10px]">
                          {hindi ? "दिव्य महाविद्या" : "DIVINE MAHAVIDYA"}
                        </p>

                        <h3 className="font-[var(--font-playfair)] text-xl font-semibold text-white drop-shadow-lg sm:text-2xl">
                          {title}
                        </h3>
                      </div>
                    </div>

                    {/* CONTENT */}
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <p className="flex items-center gap-2 text-[10px] font-semibold tracking-wide text-[#d6ad62] sm:text-xs">
                        <Sparkles size={13} />
                        {subtitle}
                      </p>

                      <p className="mt-4 flex-1 text-xs leading-7 text-[#c0ad91] sm:text-sm sm:leading-8">
                        {description}
                      </p>

                      <div className="my-5 h-px bg-gradient-to-r from-[#d6ad62]/30 via-[#d6ad62]/10 to-transparent" />

                      {item.featured ? (
                        <Link
                          href="/about"
                          className="inline-flex min-h-10 items-center justify-between gap-2 text-xs font-bold text-[#e6c27d] transition-all hover:text-[#f0d18e] sm:text-sm"
                        >
                          <span>
                            {hindi
                              ? "माँ बगलामुखी के बारे में जानें"
                              : "Discover Maa Baglamukhi"}
                          </span>

                          <ArrowRight
                            size={17}
                            className="shrink-0 transition-transform group-hover:translate-x-1"
                          />
                        </Link>
                      ) : (
                        <div className="flex items-center justify-between text-[10px] text-[#b9a88f] sm:text-xs">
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
        <section className="relative isolate overflow-hidden border-b border-[#d6ad62]/15">
          <div className="absolute inset-0 -z-10 bg-[#160c06]/65" />
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(214,173,98,0.15),transparent_65%)]" />

          <div className="relative mx-auto max-w-5xl px-4 py-16 text-center sm:px-8 sm:py-24">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#d6ad62]/40 bg-[#d6ad62]/10 shadow-[0_0_45px_rgba(214,173,98,0.12)]">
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

            <p className="mx-auto mt-5 max-w-2xl text-xs leading-8 text-[#c0ad91] sm:text-sm">
              {hindi
                ? "माँ बगलामुखी से जुड़ी पूजा, हवन और पारंपरिक धार्मिक अनुष्ठानों के बारे में जानें। अपनी श्रद्धा और आवश्यकता के अनुसार पूजा संबंधी जानकारी प्राप्त करने के लिए हमसे संपर्क करें।"
                : "Explore traditional pooja, havan and spiritual rituals associated with Maa Baglamukhi. Connect with us to learn more about the rituals and available arrangements."}
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/pooja-havan"
                className="inline-flex min-h-12 items-center gap-3 rounded-full bg-gradient-to-r from-[#d6ad62] to-[#f0d18e] px-8 py-3.5 text-sm font-bold text-[#17110d] shadow-xl shadow-[#d6ad62]/10 transition duration-300 hover:-translate-y-1 hover:shadow-[#d6ad62]/20"
              >
                {hindi ? "पूजा एवं हवन देखें" : "Explore Pooja & Havan"}
                <ArrowUpRight size={18} />
              </Link>

              <Link
                href="/booking"
                className="inline-flex min-h-12 items-center gap-3 rounded-full border border-[#d6ad62]/40 bg-[#d6ad62]/5 px-8 py-3.5 text-sm font-semibold text-[#e6c27d] transition duration-300 hover:-translate-y-1 hover:border-[#d6ad62] hover:bg-[#d6ad62]/10"
              >
                {hindi ? "पूजा संबंधी पूछताछ" : "Enquire About Pooja"}
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
