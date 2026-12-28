
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Flower2,
  Flame,
  HandHeart,
  Sparkles,
  ShieldCheck,
  CalendarDays,
  BookOpen,
  Clock,
  Sun,
  Star,
  CircleHelp,
  ChevronDown,
  Heart,
  Users,
  Lamp,
  Leaf,
  CircleCheck,
  Phone,
} from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SectionHeading from "@/components/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";

const poojaServices = [
  {
    number: "01",
    icon: Flower2,
    title: "Maa Baglamukhi Pooja",
    hindiTitle: "माँ बगलामुखी पूजा",
    description:
      "A traditional worship dedicated to Maa Baglamukhi, performed with Vedic mantras, devotional prayers and traditional rituals.",
    hindiDescription:
      "माँ बगलामुखी को समर्पित पारंपरिक पूजा, जिसमें वैदिक मंत्र, भक्तिपूर्ण प्रार्थना और पारंपरिक विधियों का समावेश होता है।",
    features: [
      "Vedic Mantra Jaap",
      "Traditional Pooja Vidhi",
      "Sankalp and Prarthana",
      "Pooja Samagri Guidance",
    ],
    hindiFeatures: [
      "वैदिक मंत्र जाप",
      "पारंपरिक पूजा विधि",
      "संकल्प एवं प्रार्थना",
      "पूजा सामग्री की जानकारी",
    ],
  },
  {
    number: "02",
    icon: Flame,
    title: "Baglamukhi Havan",
    hindiTitle: "बगलामुखी हवन",
    description:
      "A sacred fire ritual performed with traditional offerings, Vedic mantra recitation and a properly arranged havan kund.",
    hindiDescription:
      "पारंपरिक आहुतियों, वैदिक मंत्रों और विधिवत हवन कुंड के साथ संपन्न होने वाला पवित्र हवन।",
    features: [
      "Havan Kund Preparation",
      "Vedic Mantra Recitation",
      "Traditional Offerings",
      "Purnahuti Ritual",
    ],
    hindiFeatures: [
      "हवन कुंड की तैयारी",
      "वैदिक मंत्र उच्चारण",
      "पारंपरिक आहुतियाँ",
      "पूर्णाहुति विधि",
    ],
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Special Anushthan",
    hindiTitle: "विशेष अनुष्ठान",
    description:
      "Customized spiritual rituals arranged according to the devotee's requirements, consultation and traditional practices.",
    hindiDescription:
      "श्रद्धालु की आवश्यकता, परामर्श और पारंपरिक विधियों के अनुसार विशेष आध्यात्मिक अनुष्ठान की व्यवस्था।",
    features: [
      "Personal Consultation",
      "Ritual Planning",
      "Traditional Vedic Vidhi",
      "Jaap and Havan Options",
    ],
    hindiFeatures: [
      "व्यक्तिगत परामर्श",
      "अनुष्ठान की योजना",
      "पारंपरिक वैदिक विधि",
      "जाप एवं हवन के विकल्प",
    ],
  },
  {
    number: "04",
    icon: BookOpen,
    title: "Mantra Jaap",
    hindiTitle: "मंत्र जाप",
    description:
      "Devotional mantra recitation performed with a traditional approach, discipline and a planned jaap procedure.",
    hindiDescription:
      "पारंपरिक विधि, अनुशासन और निर्धारित प्रक्रिया के साथ भक्तिपूर्ण मंत्र जाप।",
    features: [
      "Jaap Planning",
      "Mantra Recitation",
      "Sankalp",
      "Traditional Procedure",
    ],
    hindiFeatures: [
      "जाप की योजना",
      "मंत्र उच्चारण",
      "संकल्प",
      "पारंपरिक प्रक्रिया",
    ],
  },
  {
    number: "05",
    icon: HandHeart,
    title: "Griha Shanti Pooja",
    hindiTitle: "गृह शांति पूजा",
    description:
      "Traditional worship and prayers arranged for peace, well-being and auspicious beginnings at home.",
    hindiDescription:
      "घर में शांति, मंगलकामना और शुभ कार्यों के लिए पारंपरिक पूजा एवं प्रार्थना की व्यवस्था।",
    features: [
      "Pooja Arrangement",
      "Traditional Rituals",
      "Family Sankalp",
      "Pooja Samagri Guidance",
    ],
    hindiFeatures: [
      "पूजा की व्यवस्था",
      "पारंपरिक अनुष्ठान",
      "परिवार का संकल्प",
      "पूजा सामग्री की जानकारी",
    ],
  },
  {
    number: "06",
    icon: ShieldCheck,
    title: "Navgraha Shanti Pooja",
    hindiTitle: "नवग्रह शांति पूजा",
    description:
      "A traditional Vedic worship associated with Navgraha prayers, mantra recitation and ritual offerings.",
    hindiDescription:
      "नवग्रह मंत्रों, प्रार्थनाओं और पारंपरिक वैदिक विधियों से संबंधित पूजा।",
    features: [
      "Navgraha Pooja",
      "Vedic Mantras",
      "Traditional Offerings",
      "Sankalp and Prarthana",
    ],
    hindiFeatures: [
      "नवग्रह पूजा",
      "वैदिक मंत्र",
      "पारंपरिक आहुतियाँ",
      "संकल्प एवं प्रार्थना",
    ],
  },
];

const poojaSteps = [
  {
    number: "01",
    icon: Sun,
    title: "Sankalp",
    hindiTitle: "संकल्प",
    description:
      "The devotee shares their name and purpose of worship. The ritual is planned after discussing the requirements.",
    hindiDescription:
      "श्रद्धालु अपना नाम और पूजा का उद्देश्य बताते हैं। आवश्यकताओं पर चर्चा के बाद पूजा की योजना बनाई जाती है।",
  },
  {
    number: "02",
    icon: Flower2,
    title: "Ganesh Poojan",
    hindiTitle: "गणेश पूजन",
    description:
      "The traditional procedure begins with prayers to Lord Ganesha and the preparation of the worship area.",
    hindiDescription:
      "पारंपरिक विधि में सर्वप्रथम भगवान गणेश का पूजन और पूजा स्थल की तैयारी की जाती है।",
  },
  {
    number: "03",
    icon: BookOpen,
    title: "Mantra & Pooja",
    hindiTitle: "मंत्र एवं पूजा",
    description:
      "The selected pooja is performed with traditional prayers, mantra recitation and prescribed rituals.",
    hindiDescription:
      "चयनित पूजा पारंपरिक प्रार्थनाओं, मंत्र उच्चारण और निर्धारित विधियों के साथ संपन्न की जाती है।",
  },
  {
    number: "04",
    icon: Flame,
    title: "Havan & Aarti",
    hindiTitle: "हवन एवं आरती",
    description:
      "Where included in the selected ritual, havan offerings and aarti are performed as part of the ceremony.",
    hindiDescription:
      "चयनित अनुष्ठान में शामिल होने पर हवन की आहुतियाँ और आरती की जाती है।",
  },
];

const havanItems = [
  {
    icon: Flame,
    title: "Havan Kund",
    hindiTitle: "हवन कुंड",
    description: "A suitable and properly arranged sacred fire altar.",
    hindiDescription: "उचित रूप से व्यवस्थित पवित्र अग्नि कुंड।",
  },
  {
    icon: Leaf,
    title: "Havan Samagri",
    hindiTitle: "हवन सामग्री",
    description: "Traditional herbs and ingredients used for offerings.",
    hindiDescription: "आहुतियों के लिए उपयोग होने वाली पारंपरिक सामग्री।",
  },
  {
    icon: Flower2,
    title: "Flowers & Akshat",
    hindiTitle: "पुष्प एवं अक्षत",
    description: "Flowers, rice and other traditional worship items.",
    hindiDescription: "पुष्प, अक्षत और पूजा में उपयोग होने वाली सामग्री।",
  },
  {
    icon: Lamp,
    title: "Diya & Kalash",
    hindiTitle: "दीपक एवं कलश",
    description: "Traditional devotional arrangements for the ceremony.",
    hindiDescription: "अनुष्ठान के लिए पारंपरिक धार्मिक व्यवस्था।",
  },
];

const faqs = [
  {
    question: "How can I book Maa Baglamukhi Pooja?",
    hindiQuestion: "माँ बगलामुखी पूजा की बुकिंग कैसे करें?",
    answer:
      "You can submit your details through the booking page or contact us. Our team can discuss the pooja type, date, location and arrangements with you.",
    hindiAnswer:
      "आप बुकिंग पेज पर अपनी जानकारी भेज सकते हैं या हमसे संपर्क कर सकते हैं। हमारी टीम पूजा के प्रकार, तिथि, स्थान और व्यवस्था के बारे में चर्चा करेगी।",
  },
  {
    question: "Can the pooja be arranged according to my requirements?",
    hindiQuestion: "क्या मेरी आवश्यकता के अनुसार पूजा हो सकती है?",
    answer:
      "Yes. You can share your requirements during consultation. The available ritual arrangements can be discussed according to your preferences.",
    hindiAnswer:
      "हाँ। आप परामर्श के दौरान अपनी आवश्यकताएँ बता सकते हैं। आपकी पसंद के अनुसार उपलब्ध अनुष्ठान व्यवस्थाओं पर चर्चा की जा सकती है।",
  },
  {
    question: "Is havan included in every pooja?",
    hindiQuestion: "क्या हर पूजा में हवन शामिल होता है?",
    answer:
      "Not necessarily. Havan is included only when it is part of the selected ritual. Please confirm the details before booking.",
    hindiAnswer:
      "जरूरी नहीं। हवन तभी शामिल होता है जब वह चयनित पूजा का हिस्सा हो। बुकिंग से पहले इसकी जानकारी अवश्य प्राप्त करें।",
  },
  {
    question: "Do I need to arrange pooja samagri?",
    hindiQuestion: "क्या मुझे पूजा सामग्री की व्यवस्था करनी होगी?",
    answer:
      "The samagri requirements depend on the selected pooja. You can ask our team for a list and discuss the arrangement in advance.",
    hindiAnswer:
      "पूजा सामग्री की आवश्यकता चयनित पूजा पर निर्भर करती है। आप हमारी टीम से सामग्री की सूची और व्यवस्था के बारे में पहले जानकारी ले सकते हैं।",
  },
  {
    question: "Can I enquire about pooja dates and charges?",
    hindiQuestion: "क्या पूजा की तिथि और शुल्क की जानकारी मिल सकती है?",
    answer:
      "Yes. Contact us with your preferred date, location and pooja requirements to discuss availability and applicable charges.",
    hindiAnswer:
      "हाँ। अपनी पसंद की तिथि, स्थान और पूजा की आवश्यकता बताकर उपलब्धता एवं लागू शुल्क की जानकारी प्राप्त कर सकते हैं।",
  },
];

export default function PoojaHavanPage() {
  const { lang } = useLanguage();
  const isHindi = lang === "hi";
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-[#160c06] text-[#f3e4ca]">
      {/* GLOBAL BACKGROUND IMAGE */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="absolute -inset-[6%] bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/pooja-havan-bg.jpg')",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center center",
            backgroundSize: "cover",
            filter: "brightness(0.82) contrast(1.08) saturate(0.95)",
            animation: "poojaBackground 100s ease-in-out infinite alternate",
            willChange: "transform",
          }}
        />
        <div className="absolute inset-0 bg-[#160c06]/60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(214,173,98,0.13),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(10,5,2,0.30)_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#160c06]/10 via-transparent to-[#160c06]/50" />
      </div>

      <style jsx global>{`
        @keyframes poojaBackground {
          0% { transform: scale(1.04); }
          100% { transform: scale(1.13); }
        }
        html { scroll-behavior: smooth; }
        @media (prefers-reduced-motion: reduce) {
          *, html { scroll-behavior: auto !important; animation: none !important; }
        }
      `}</style>

      <div className="relative z-10">
        <Header />

        <main>
          {/* HERO */}
          <section className="relative overflow-hidden border-b border-[#d6ad62]/15">
            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#160c06]/20 via-[#160c06]/25 to-[#160c06]/65" />
            <div className="absolute right-[-100px] top-10 -z-10 h-72 w-72 rounded-full bg-[#d6ad62]/10 blur-[100px]" />

            <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-2 lg:gap-14 lg:py-20">
              <div>
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d6ad62]/30 bg-[#160c06]/65 px-4 py-2 backdrop-blur-md">
                  <Flower2 size={15} className="text-[#e6c27d]" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#e6c27d]">
                    {isHindi ? "वैदिक पूजा एवं अनुष्ठान" : "Vedic Pooja & Rituals"}
                  </span>
                </div>

                <h1 className="max-w-2xl font-[var(--font-playfair)] text-4xl font-bold leading-tight text-[#f3e4ca] sm:text-5xl lg:text-6xl">
                  {isHindi ? (
                    <>
                      माँ बगलामुखी की
                      <span className="mt-2 block text-[#d6ad62]">पूजा एवं हवन</span>
                    </>
                  ) : (
                    <>
                      Sacred Pooja &
                      <span className="mt-2 block text-[#d6ad62]">Vedic Havan</span>
                    </>
                  )}
                </h1>

                <p className="mt-5 max-w-xl text-sm leading-8 text-[#d0bea1] sm:text-base">
                  {isHindi
                    ? "माँ बगलामुखी की आराधना, वैदिक पूजा, हवन और पारंपरिक अनुष्ठानों के बारे में विस्तृत जानकारी प्राप्त करें। पूजा की विधि, सामग्री, बुकिंग और उपलब्ध व्यवस्थाओं के लिए हमसे संपर्क करें।"
                    : "Discover traditional worship of Maa Baglamukhi, Vedic pooja, sacred havan and spiritual rituals. Learn about the procedure, samagri, booking and available arrangements."}
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/booking"
                    className="inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#d6ad62] to-[#f0d18e] px-7 py-3.5 text-sm font-bold text-[#21170f] shadow-lg transition hover:-translate-y-1"
                  >
                    {isHindi ? "पूजा बुक करें" : "Book a Pooja"}
                    <ArrowUpRight size={18} />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-3 rounded-full border border-[#d6ad62]/40 bg-[#160c06]/50 px-7 py-3.5 text-sm font-semibold text-[#e6c27d] backdrop-blur-sm transition hover:bg-[#d6ad62]/10"
                  >
                    {isHindi ? "संपर्क करें" : "Contact Us"}
                    <ArrowRight size={17} />
                  </Link>
                </div>

                <div className="mt-8 grid grid-cols-3 gap-3 border-t border-[#d6ad62]/20 pt-6">
                  {[
                    { title: "वैदिक", en: "Vedic Rituals" },
                    { title: "श्रद्धा", en: "Faith & Devotion" },
                    { title: "मंत्र", en: "Mantra Jaap" },
                  ].map((item) => (
                    <div key={item.title}>
                      <p className="font-[var(--font-playfair)] text-xl text-[#e6c27d] sm:text-2xl">{item.title}</p>
                      <p className="mt-1 text-[11px] text-[#c0ad91]">{isHindi ? item.title === "वैदिक" ? "पारंपरिक विधियाँ" : item.title === "श्रद्धा" ? "भक्ति एवं समर्पण" : "वैदिक मंत्र जाप" : item.en}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-xl pb-5">
                <div className="absolute -inset-3 rounded-[2rem] border border-[#d6ad62]/20" />
                <div className="relative overflow-hidden rounded-[1.7rem] border border-[#d6ad62]/30 bg-[#21170f] shadow-2xl shadow-black/40">
                  <img
                    src="/images/baglamukhi.jpg"
                    alt="Maa Baglamukhi"
                    className="h-auto max-h-[560px] w-full object-contain"
                  />
                </div>
                <div className="absolute -bottom-1 left-4 right-4 rounded-2xl border border-[#d6ad62]/25 bg-[#17100a]/95 p-4 shadow-2xl backdrop-blur-md sm:left-8 sm:right-8">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#d6ad62]/15">
                      <Flower2 className="text-[#e6c27d]" size={22} />
                    </div>
                    <div>
                      <p className="font-[var(--font-playfair)] text-base font-semibold text-[#f3e4ca]">
                        {isHindi ? "माँ पीताम्बरा" : "Maa Pitambara"}
                      </p>
                      <p className="mt-1 text-xs text-[#c0ad91]">
                        {isHindi ? "भक्ति, श्रद्धा और साधना" : "Devotion, Faith & Spirituality"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* INTRODUCTION */}
          <section className="border-b border-[#d6ad62]/10 bg-[#160c06]/40">
            <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-12">
              <div className="grid gap-7 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
                <div>
                  <p className="text-xs font-bold tracking-[0.25em] text-[#d6ad62]">
                    {isHindi ? "माँ बगलामुखी आराधना" : "ABOUT THE WORSHIP"}
                  </p>
                  <h2 className="mt-3 font-[var(--font-playfair)] text-2xl font-bold text-[#f3e4ca] sm:text-3xl">
                    {isHindi ? "माँ बगलामुखी पूजा का महत्व" : "About Maa Baglamukhi Pooja"}
                  </h2>
                  <p className="mt-4 text-sm leading-8 text-[#c0ad91]">
                    {isHindi
                      ? "माँ बगलामुखी दस महाविद्याओं में से एक मानी जाती हैं। उनकी आराधना परंपरागत रूप से मंत्र जाप, पूजा, हवन और विशेष अनुष्ठानों के माध्यम से की जाती है। श्रद्धालु अपनी आस्था, परंपरा और व्यक्तिगत आवश्यकता के अनुसार पूजा का चयन कर सकते हैं।"
                      : "Maa Baglamukhi is revered as one of the ten Mahavidyas. Her worship is traditionally associated with mantra jaap, pooja, havan and special spiritual rituals. Devotees may enquire about the appropriate arrangements according to their faith, traditions and individual requirements."}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: BookOpen, title: "Vedic Vidhi", hi: "वैदिक विधि" },
                    { icon: Flame, title: "Sacred Havan", hi: "पवित्र हवन" },
                    { icon: Flower2, title: "Pooja & Archana", hi: "पूजा एवं अर्चना" },
                    { icon: Heart, title: "Devotional Jaap", hi: "भक्तिपूर्ण जाप" },
                  ].map((item) => (
                    <div key={item.title} className="rounded-2xl border border-[#d6ad62]/20 bg-[#21170f]/85 p-4">
                      <item.icon size={22} className="text-[#e6c27d]" />
                      <p className="mt-3 text-sm font-semibold text-[#f3e4ca]">{isHindi ? item.hi : item.title}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* SERVICES */}
          <section className="border-b border-[#d6ad62]/10 bg-[#160c06]/30">
            <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14">
              <SectionHeading
                eyebrow={isHindi ? "हमारी सेवाएँ" : "OUR SERVICES"}
                title={isHindi ? "पूजा एवं हवन सेवाएँ" : "Pooja & Havan Services"}
                description={isHindi
                  ? "अपनी आध्यात्मिक आवश्यकता के अनुसार पूजा और अनुष्ठान के विकल्पों की जानकारी प्राप्त करें।"
                  : "Explore traditional worship and ritual options according to your spiritual requirements."}
                centered
              />

              <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {poojaServices.map((service) => {
                  const Icon = service.icon;
                  return (
                    <article
                      key={service.number}
                      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#d6ad62]/20 bg-[#1b130d]/95 p-6 shadow-xl shadow-black/20 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-[#d6ad62]/50 hover:shadow-2xl sm:p-7"
                    >
                      <div className="absolute right-5 top-5 font-[var(--font-playfair)] text-4xl font-bold text-[#d6ad62]/10">{service.number}</div>
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#d6ad62]/25 bg-[#d6ad62]/10 transition group-hover:bg-[#d6ad62]/20">
                        <Icon size={25} className="text-[#e6c27d]" />
                      </div>
                      <h3 className="mt-5 font-[var(--font-playfair)] text-xl font-bold text-[#f3e4ca]">
                        {isHindi ? service.hindiTitle : service.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-[#c0ad91]">
                        {isHindi ? service.hindiDescription : service.description}
                      </p>
                      <div className="mt-5 space-y-2.5 border-t border-[#d6ad62]/15 pt-4">
                        {(isHindi ? service.hindiFeatures : service.features).map((feature) => (
                          <div key={feature} className="flex items-center gap-2.5 text-sm text-[#d0bea1]">
                            <CheckCircle2 size={15} className="shrink-0 text-[#d6ad62]" />
                            {feature}
                          </div>
                        ))}
                      </div>
                      <Link href="/booking" className="mt-6 inline-flex items-center gap-2 border-t border-[#d6ad62]/15 pt-4 text-sm font-semibold text-[#e6c27d] transition hover:text-[#f0d18e]">
                        {isHindi ? "पूजा के लिए पूछताछ करें" : "Enquire About Pooja"}
                        <ArrowUpRight size={17} />
                      </Link>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* POOJA PROCEDURE */}
          <section className="border-b border-[#d6ad62]/10 bg-[#100904]/65">
            <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14">
              <SectionHeading
                eyebrow={isHindi ? "पारंपरिक पूजा विधि" : "TRADITIONAL PROCEDURE"}
                title={isHindi ? "पूजा की सामान्य विधि" : "Traditional Pooja Procedure"}
                description={isHindi
                  ? "पूजा के प्रकार और परंपरा के अनुसार विधि में बदलाव हो सकता है। सामान्य रूप से इन चरणों का पालन किया जाता है।"
                  : "The procedure may vary according to the selected ritual and tradition. These are common stages of worship."}
                centered
              />

              <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {poojaSteps.map((step) => {
                  const Icon = step.icon;
                  return (
                    <div key={step.number} className="relative rounded-2xl border border-[#d6ad62]/20 bg-[#1b130d]/90 p-5 backdrop-blur-sm">
                      <div className="flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#d6ad62]/10">
                          <Icon size={22} className="text-[#e6c27d]" />
                        </div>
                        <span className="font-[var(--font-playfair)] text-3xl font-bold text-[#d6ad62]/25">{step.number}</span>
                      </div>
                      <h3 className="mt-4 font-[var(--font-playfair)] text-lg font-bold text-[#f3e4ca]">
                        {isHindi ? step.hindiTitle : step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-[#c0ad91]">
                        {isHindi ? step.hindiDescription : step.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* HAVAN SAMAGRI */}
          <section className="border-b border-[#d6ad62]/10 bg-[#160c06]/40">
            <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-8 sm:py-14 lg:grid-cols-2 lg:items-center">
              <div>
                <p className="text-xs font-bold tracking-[0.25em] text-[#d6ad62]">
                  {isHindi ? "हवन की तैयारी" : "HAVAN PREPARATION"}
                </p>
                <h2 className="mt-3 font-[var(--font-playfair)] text-2xl font-bold text-[#f3e4ca] sm:text-3xl">
                  {isHindi ? "हवन सामग्री एवं व्यवस्था" : "Havan Samagri & Arrangements"}
                </h2>
                <p className="mt-4 text-sm leading-8 text-[#c0ad91]">
                  {isHindi
                    ? "हवन के लिए आवश्यक सामग्री और व्यवस्था अनुष्ठान के प्रकार, परंपरा और स्थान के अनुसार अलग हो सकती है। बुकिंग से पहले सामग्री की सूची और उपलब्ध व्यवस्थाओं के बारे में जानकारी प्राप्त करें।"
                    : "The required havan materials and arrangements may vary according to the ritual, tradition and venue. Before booking, enquire about the samagri list and available arrangements."}
                </p>
                <Link href="/booking" className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#d6ad62]/40 px-6 py-3 text-sm font-semibold text-[#e6c27d] transition hover:bg-[#d6ad62]/10">
                  {isHindi ? "सामग्री की जानकारी लें" : "Enquire About Samagri"}
                  <ArrowRight size={17} />
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {havanItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="rounded-2xl border border-[#d6ad62]/20 bg-[#21170f]/90 p-4 sm:p-5">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#d6ad62]/10">
                        <Icon size={22} className="text-[#e6c27d]" />
                      </div>
                      <h3 className="mt-3 text-sm font-bold text-[#f3e4ca]">
                        {isHindi ? item.hindiTitle : item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-6 text-[#c0ad91]">
                        {isHindi ? item.hindiDescription : item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* BOOKING PROCESS */}
          <section className="border-y border-[#d6ad62]/15 bg-[#100904]/65">
            <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14">
              <SectionHeading
                eyebrow={isHindi ? "बुकिंग प्रक्रिया" : "BOOKING PROCESS"}
                title={isHindi ? "पूजा की व्यवस्था कैसे करें?" : "How to Arrange a Pooja?"}
                description={isHindi
                  ? "अपनी आवश्यकता साझा करें और पूजा की व्यवस्था के बारे में जानकारी प्राप्त करें।"
                  : "Share your requirements and get information about arranging your preferred pooja."}
                centered
              />

              <div className="mt-9 grid gap-5 md:grid-cols-3">
                {[
                  {
                    number: "01",
                    title: "Choose Your Pooja",
                    hindiTitle: "अपनी पूजा चुनें",
                    description: "Explore the available pooja and havan services.",
                    hindiDescription: "उपलब्ध पूजा और हवन सेवाओं के बारे में जानें।",
                    icon: BookOpen,
                  },
                  {
                    number: "02",
                    title: "Share Your Details",
                    hindiTitle: "अपनी जानकारी दें",
                    description: "Submit your preferred pooja, date and contact details.",
                    hindiDescription: "अपनी पसंद की पूजा, तिथि और संपर्क की जानकारी साझा करें।",
                    icon: CalendarDays,
                  },
                  {
                    number: "03",
                    title: "Get Confirmation",
                    hindiTitle: "पुष्टि प्राप्त करें",
                    description: "Discuss availability and arrangements with our team.",
                    hindiDescription: "हमारी टीम से उपलब्धता और व्यवस्था की जानकारी प्राप्त करें।",
                    icon: CheckCircle2,
                  },
                ].map((step) => {
                  const Icon = step.icon;
                  return (
                    <div key={step.number} className="rounded-2xl border border-[#d6ad62]/20 bg-[#1b130d]/90 p-6 text-center backdrop-blur-md transition hover:-translate-y-1 hover:border-[#d6ad62]/40">
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#d6ad62]/30 bg-[#d6ad62]/10">
                        <Icon size={25} className="text-[#e6c27d]" />
                      </div>
                      <p className="mt-4 text-xs font-bold tracking-[0.25em] text-[#d6ad62]">STEP {step.number}</p>
                      <h3 className="mt-2 font-[var(--font-playfair)] text-lg font-bold text-[#f3e4ca]">
                        {isHindi ? step.hindiTitle : step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-[#c0ad91]">
                        {isHindi ? step.hindiDescription : step.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* WHY CHOOSE US */}
          <section className="border-b border-[#d6ad62]/10 bg-[#160c06]/40">
            <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14">
              <SectionHeading
                eyebrow={isHindi ? "हमसे क्यों संपर्क करें" : "WHY CONNECT WITH US"}
                title={isHindi ? "पूजा व्यवस्था में सहयोग" : "Support for Your Pooja Arrangements"}
                description={isHindi
                  ? "पूजा से संबंधित जानकारी और व्यवस्था पर चर्चा करने के लिए सहयोग प्राप्त करें।"
                  : "Get assistance in understanding the ritual and discussing the arrangements."}
                centered
              />

              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { icon: Users, title: "Personal Guidance", hi: "व्यक्तिगत मार्गदर्शन", desc: "Discuss your requirements.", hiDesc: "अपनी आवश्यकताओं पर चर्चा करें।" },
                  { icon: BookOpen, title: "Ritual Information", hi: "पूजा की जानकारी", desc: "Understand the ritual procedure.", hiDesc: "पूजा विधि की जानकारी प्राप्त करें।" },
                  { icon: CalendarDays, title: "Date Discussion", hi: "तिथि पर चर्चा", desc: "Discuss your preferred date.", hiDesc: "अपनी पसंद की तिथि बताएं।" },
                  { icon: HandHeart, title: "Arrangement Support", hi: "व्यवस्था में सहयोग", desc: "Discuss available arrangements.", hiDesc: "उपलब्ध व्यवस्थाओं पर चर्चा करें।" },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="rounded-2xl border border-[#d6ad62]/20 bg-[#21170f]/85 p-5">
                      <Icon size={25} className="text-[#e6c27d]" />
                      <h3 className="mt-3 text-sm font-bold text-[#f3e4ca]">{isHindi ? item.hi : item.title}</h3>
                      <p className="mt-2 text-xs leading-6 text-[#c0ad91]">{isHindi ? item.hiDesc : item.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="border-b border-[#d6ad62]/10 bg-[#100904]/65">
            <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-14">
              <SectionHeading
                eyebrow={isHindi ? "अक्सर पूछे जाने वाले प्रश्न" : "FREQUENTLY ASKED QUESTIONS"}
                title={isHindi ? "आपके सवालों के जवाब" : "Frequently Asked Questions"}
                description={isHindi
                  ? "पूजा, हवन और बुकिंग से संबंधित सामान्य प्रश्नों के उत्तर।"
                  : "Find answers to common questions about pooja, havan and booking."}
                centered
              />

              <div className="mt-8 space-y-3">
                {faqs.map((faq, index) => {
                  const isOpen = openFaq === index;
                  return (
                    <div key={index} className="overflow-hidden rounded-2xl border border-[#d6ad62]/20 bg-[#1b130d]/90">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : index)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                      >
                        <span className="flex items-center gap-3 text-sm font-semibold text-[#f3e4ca] sm:text-base">
                          <CircleHelp size={19} className="shrink-0 text-[#d6ad62]" />
                          {isHindi ? faq.hindiQuestion : faq.question}
                        </span>
                        <ChevronDown size={19} className={`shrink-0 text-[#d6ad62] transition-transform ${isOpen ? "rotate-180" : ""}`} />
                      </button>
                      {isOpen && (
                        <div className="border-t border-[#d6ad62]/15 px-5 py-4">
                          <p className="text-sm leading-7 text-[#c0ad91]">
                            {isHindi ? faq.hindiAnswer : faq.answer}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14">
            <div className="relative overflow-hidden rounded-[2rem] border border-[#d6ad62]/30 bg-gradient-to-br from-[#2a1c10]/95 via-[#1b120b]/95 to-[#100904]/95 px-6 py-10 text-center shadow-2xl shadow-black/30 backdrop-blur-md sm:px-12 sm:py-14">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#d6ad62]/10 blur-[80px]" />
              <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#d6ad62]/10 blur-[80px]" />

              <div className="relative mx-auto max-w-3xl">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#d6ad62]/30 bg-[#d6ad62]/10">
                  <Flower2 size={27} className="text-[#e6c27d]" />
                </div>

                <h2 className="mt-5 font-[var(--font-playfair)] text-2xl font-bold leading-tight text-[#f3e4ca] sm:text-3xl lg:text-4xl">
                  {isHindi ? "अपनी पूजा की जानकारी प्राप्त करें" : "Begin Your Spiritual Journey"}
                </h2>

                <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-[#c0ad91] sm:text-base">
                  {isHindi
                    ? "माँ बगलामुखी की पूजा और हवन से संबंधित जानकारी, तिथि, सामग्री एवं व्यवस्था के लिए हमसे संपर्क करें।"
                    : "Contact us to enquire about Maa Baglamukhi pooja, havan, dates, samagri and traditional ritual arrangements."}
                </p>

                <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                  <Link href="/booking" className="inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#d6ad62] to-[#f0d18e] px-8 py-3.5 text-sm font-bold text-[#21170f] shadow-lg transition hover:-translate-y-1">
                    {isHindi ? "अभी पूछताछ करें" : "Enquire Now"}
                    <ArrowUpRight size={18} />
                  </Link>
                  <Link href="/contact" className="inline-flex items-center justify-center gap-3 rounded-full border border-[#d6ad62]/40 px-8 py-3.5 text-sm font-semibold text-[#e6c27d] transition hover:bg-[#d6ad62]/10">
                    <Phone size={17} />
                    {isHindi ? "संपर्क करें" : "Contact Us"}
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
        <WhatsAppButton />
      </div>
    </div>
  );
}
