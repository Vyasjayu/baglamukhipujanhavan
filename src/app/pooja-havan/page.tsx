
"use client";

import Link from "next/link";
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
      "A traditional worship dedicated to Maa Baglamukhi with Vedic rituals and devotional prayers.",
    hindiDescription:
      "माँ बगलामुखी को समर्पित पारंपरिक पूजा, वैदिक विधि और भक्तिपूर्ण मंत्रों के साथ।",
    features: [
      "Vedic Mantra Jaap",
      "Traditional Pooja Vidhi",
      "Sankalp and Prarthana",
    ],
    hindiFeatures: [
      "वैदिक मंत्र जाप",
      "पारंपरिक पूजा विधि",
      "संकल्प एवं प्रार्थना",
    ],
  },
  {
    number: "02",
    icon: Flame,
    title: "Baglamukhi Havan",
    hindiTitle: "बगलामुखी हवन",
    description:
      "A sacred fire ritual performed with traditional offerings, Vedic mantras and prayers.",
    hindiDescription:
      "पारंपरिक आहुतियों, वैदिक मंत्रों और प्रार्थनाओं के साथ किया जाने वाला पवित्र हवन।",
    features: [
      "Havan Preparation",
      "Vedic Mantra Recitation",
      "Traditional Offerings",
    ],
    hindiFeatures: [
      "हवन की तैयारी",
      "वैदिक मंत्र उच्चारण",
      "पारंपरिक आहुतियाँ",
    ],
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Special Anushthan",
    hindiTitle: "विशेष अनुष्ठान",
    description:
      "Customized spiritual rituals arranged according to the devotee's requirements and consultation.",
    hindiDescription:
      "श्रद्धालु की आवश्यकता और परामर्श के अनुसार विशेष आध्यात्मिक अनुष्ठान की व्यवस्था।",
    features: [
      "Personal Consultation",
      "Ritual Planning",
      "Traditional Vedic Vidhi",
    ],
    hindiFeatures: [
      "व्यक्तिगत परामर्श",
      "अनुष्ठान की योजना",
      "पारंपरिक वैदिक विधि",
    ],
  },
  {
    number: "04",
    icon: BookOpen,
    title: "Mantra Jaap",
    hindiTitle: "मंत्र जाप",
    description:
      "Devotional mantra recitation performed with a traditional approach and spiritual discipline.",
    hindiDescription:
      "पारंपरिक विधि और आध्यात्मिक अनुशासन के साथ भक्तिपूर्ण मंत्र जाप।",
    features: [
      "Jaap Planning",
      "Mantra Recitation",
      "Sankalp",
    ],
    hindiFeatures: [
      "जाप की योजना",
      "मंत्र उच्चारण",
      "संकल्प",
    ],
  },
  {
    number: "05",
    icon: HandHeart,
    title: "Griha Shanti Pooja",
    hindiTitle: "गृह शांति पूजा",
    description:
      "Traditional worship and prayers arranged for peace and auspicious beginnings at home.",
    hindiDescription:
      "घर में शांति और शुभ कार्यों के लिए पारंपरिक पूजा एवं प्रार्थना की व्यवस्था।",
    features: [
      "Pooja Arrangement",
      "Traditional Rituals",
      "Family Sankalp",
    ],
    hindiFeatures: [
      "पूजा की व्यवस्था",
      "पारंपरिक अनुष्ठान",
      "परिवार का संकल्प",
    ],
  },
  {
    number: "06",
    icon: ShieldCheck,
    title: "Navgraha Shanti Pooja",
    hindiTitle: "नवग्रह शांति पूजा",
    description:
      "A traditional Vedic worship associated with Navgraha prayers and rituals.",
    hindiDescription:
      "नवग्रह मंत्रों और पारंपरिक वैदिक विधियों से संबंधित पूजा।",
    features: [
      "Navgraha Pooja",
      "Vedic Mantras",
      "Traditional Offerings",
    ],
    hindiFeatures: [
      "नवग्रह पूजा",
      "वैदिक मंत्र",
      "पारंपरिक आहुतियाँ",
    ],
  },
];

export default function PoojaHavanPage() {
  const { lang } = useLanguage();
  const isHindi = lang === "hi";

  return (
    <main className="min-h-screen overflow-hidden bg-[#100904] text-[#f3e4ca]">
      <Header />

      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(214,173,98,0.16),transparent_50%),linear-gradient(180deg,#17100a_0%,#100904_100%)]" />

        <div className="absolute right-[-100px] top-10 -z-10 h-72 w-72 rounded-full bg-[#d6ad62]/10 blur-[100px]" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d6ad62]/30 bg-[#d6ad62]/10 px-4 py-2">
              <Flower2 size={15} className="text-[#e6c27d]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#e6c27d]">
                {isHindi ? "वैदिक पूजा एवं अनुष्ठान" : "Vedic Pooja & Rituals"}
              </span>
            </div>

            <h1 className="max-w-2xl font-[var(--font-playfair)] text-4xl font-bold leading-tight text-[#f3e4ca] sm:text-5xl lg:text-6xl">
              {isHindi ? (
                <>
                  माँ बगलामुखी की
                  <span className="mt-2 block text-[#d6ad62]">
                    पूजा एवं हवन
                  </span>
                </>
              ) : (
                <>
                  Sacred Pooja &
                  <span className="mt-2 block text-[#d6ad62]">
                    Vedic Havan
                  </span>
                </>
              )}
            </h1>

            <p className="mt-7 max-w-xl text-sm leading-8 text-[#b9a88f] sm:text-base">
              {isHindi
                ? "माँ बगलामुखी की आराधना, वैदिक पूजा, हवन और पारंपरिक अनुष्ठानों के बारे में जानें। अपनी आवश्यकता के अनुसार पूजा की जानकारी और परामर्श प्राप्त करें।"
                : "Explore traditional worship of Maa Baglamukhi, Vedic pooja, sacred havan and spiritual rituals. Get information and consultation according to your requirements."}
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/booking"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#d6ad62] to-[#f0d18e] px-7 py-4 text-sm font-bold text-[#21170f] shadow-lg shadow-[#d6ad62]/10 transition hover:-translate-y-1 hover:shadow-[#d6ad62]/20"
              >
                {isHindi ? "पूजा बुक करें" : "Book a Pooja"}
                <ArrowUpRight size={18} />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-[#d6ad62]/40 px-7 py-4 text-sm font-semibold text-[#e6c27d] transition hover:bg-[#d6ad62]/10"
              >
                {isHindi ? "संपर्क करें" : "Contact Us"}
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 border-t border-[#d6ad62]/15 pt-7">
              <div>
                <p className="font-[var(--font-playfair)] text-2xl text-[#e6c27d]">
                  वैदिक
                </p>
                <p className="mt-1 text-xs text-[#a99a83]">
                  {isHindi ? "पारंपरिक विधियाँ" : "Traditional Rituals"}
                </p>
              </div>

              <div className="h-12 w-px bg-[#d6ad62]/20" />

              <div>
                <p className="font-[var(--font-playfair)] text-2xl text-[#e6c27d]">
                  श्रद्धा
                </p>
                <p className="mt-1 text-xs text-[#a99a83]">
                  {isHindi ? "भक्ति एवं समर्पण" : "Devotion & Faith"}
                </p>
              </div>

              <div className="h-12 w-px bg-[#d6ad62]/20" />

              <div>
                <p className="font-[var(--font-playfair)] text-2xl text-[#e6c27d]">
                  मंत्र
                </p>
                <p className="mt-1 text-xs text-[#a99a83]">
                  {isHindi ? "वैदिक मंत्र जाप" : "Vedic Mantra Jaap"}
                </p>
              </div>
            </div>
          </div>

          {/* HERO IMAGE */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-4 rounded-[2rem] border border-[#d6ad62]/20" />

            <div className="relative overflow-hidden rounded-[1.7rem] border border-[#d6ad62]/30 bg-[#21170f]">
              <img
                src="/images/baglamukhi-hero.png"
                alt="Maa Baglamukhi"
                className="h-auto w-full object-contain"
              />
            </div>

            <div className="absolute -bottom-5 left-4 right-4 rounded-2xl border border-[#d6ad62]/25 bg-[#17100a]/95 p-4 shadow-2xl backdrop-blur-md sm:left-8 sm:right-8">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#d6ad62]/15">
                  <Flower2 className="text-[#e6c27d]" size={22} />
                </div>
                <div>
                  <p className="font-[var(--font-playfair)] text-base font-semibold text-[#f3e4ca]">
                    {isHindi ? "माँ पीताम्बरा" : "Maa Pitambara"}
                  </p>
                  <p className="mt-1 text-xs text-[#a99a83]">
                    {isHindi
                      ? "भक्ति, श्रद्धा और साधना"
                      : "Devotion, Faith & Spirituality"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading
          eyebrow={isHindi ? "हमारी सेवाएँ" : "OUR SERVICES"}
          title={
            isHindi
              ? "पूजा एवं हवन सेवाएँ"
              : "Pooja & Havan Services"
          }
          description={
            isHindi
              ? "अपनी आध्यात्मिक आवश्यकता के अनुसार पूजा और अनुष्ठान के विकल्पों की जानकारी प्राप्त करें।"
              : "Explore traditional worship and ritual options according to your spiritual requirements."
          }
          centered
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {poojaServices.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.number}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#d6ad62]/15 bg-gradient-to-b from-[#21170f] to-[#17100a] p-6 transition duration-300 hover:-translate-y-2 hover:border-[#d6ad62]/50 hover:shadow-2xl hover:shadow-black/30 sm:p-7"
              >
                <div className="absolute right-5 top-5 font-[var(--font-playfair)] text-4xl font-bold text-[#d6ad62]/10">
                  {service.number}
                </div>

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#d6ad62]/25 bg-[#d6ad62]/10 transition group-hover:bg-[#d6ad62]/20">
                  <Icon size={27} className="text-[#e6c27d]" />
                </div>

                <h3 className="mt-7 font-[var(--font-playfair)] text-xl font-bold text-[#f3e4ca]">
                  {isHindi ? service.hindiTitle : service.title}
                </h3>

                <p className="mt-4 min-h-[76px] text-sm leading-7 text-[#a99a83]">
                  {isHindi
                    ? service.hindiDescription
                    : service.description}
                </p>

                <div className="mt-6 space-y-3 border-t border-[#d6ad62]/15 pt-5">
                  {(isHindi
                    ? service.hindiFeatures
                    : service.features
                  ).map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-3 text-sm text-[#c9b99f]"
                    >
                      <CheckCircle2
                        size={16}
                        className="shrink-0 text-[#d6ad62]"
                      />
                      {feature}
                    </div>
                  ))}
                </div>

                <Link
                  href="/booking"
                  className="mt-8 inline-flex items-center gap-2 border-t border-[#d6ad62]/15 pt-5 text-sm font-semibold text-[#e6c27d] transition hover:text-[#f0d18e]"
                >
                  {isHindi ? "पूजा के लिए पूछताछ करें" : "Enquire About Pooja"}
                  <ArrowUpRight size={17} />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section className="border-y border-[#d6ad62]/15 bg-[#17100a]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
          <SectionHeading
            eyebrow={isHindi ? "बुकिंग प्रक्रिया" : "BOOKING PROCESS"}
            title={
              isHindi
                ? "पूजा की जानकारी कैसे प्राप्त करें?"
                : "How to Arrange a Pooja?"
            }
            description={
              isHindi
                ? "अपनी आवश्यकता बताएं और पूजा की व्यवस्था के बारे में जानकारी प्राप्त करें।"
                : "Share your requirements and get information about arranging your preferred pooja."
            }
            centered
          />

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Choose Your Pooja",
                hindiTitle: "अपनी पूजा चुनें",
                description:
                  "Explore the available pooja and havan services.",
                hindiDescription:
                  "उपलब्ध पूजा और हवन सेवाओं के बारे में जानें।",
                icon: BookOpen,
              },
              {
                number: "02",
                title: "Share Your Details",
                hindiTitle: "अपनी जानकारी दें",
                description:
                  "Submit your preferred pooja and contact details.",
                hindiDescription:
                  "अपनी पसंद की पूजा और संपर्क की जानकारी साझा करें।",
                icon: CalendarDays,
              },
              {
                number: "03",
                title: "Get Confirmation",
                hindiTitle: "पुष्टि प्राप्त करें",
                description:
                  "Our team can contact you to discuss the arrangements.",
                hindiDescription:
                  "व्यवस्था के संबंध में आपसे संपर्क किया जा सकता है।",
                icon: CheckCircle2,
              },
            ].map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="relative rounded-3xl border border-[#d6ad62]/20 bg-[#100904] p-7 text-center"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#d6ad62]/30 bg-[#d6ad62]/10">
                    <Icon size={27} className="text-[#e6c27d]" />
                  </div>

                  <p className="mt-6 text-xs font-bold tracking-[0.25em] text-[#d6ad62]">
                    STEP {step.number}
                  </p>

                  <h3 className="mt-3 font-[var(--font-playfair)] text-xl font-bold text-[#f3e4ca]">
                    {isHindi ? step.hindiTitle : step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#a99a83]">
                    {isHindi
                      ? step.hindiDescription
                      : step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="relative overflow-hidden rounded-[2rem] border border-[#d6ad62]/30 bg-gradient-to-br from-[#2a1c10] via-[#1b120b] to-[#100904] px-6 py-14 text-center sm:px-12 sm:py-16">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#d6ad62]/10 blur-[80px]" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#d6ad62]/10 blur-[80px]" />

          <div className="relative mx-auto max-w-3xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#d6ad62]/30 bg-[#d6ad62]/10">
              <Flower2 size={30} className="text-[#e6c27d]" />
            </div>

            <h2 className="mt-7 font-[var(--font-playfair)] text-3xl font-bold leading-tight text-[#f3e4ca] sm:text-4xl lg:text-5xl">
              {isHindi
                ? "अपनी पूजा की जानकारी प्राप्त करें"
                : "Begin Your Spiritual Journey"}
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[#b9a88f] sm:text-base">
              {isHindi
                ? "माँ बगलामुखी की पूजा और हवन से संबंधित जानकारी एवं व्यवस्था के लिए हमसे संपर्क करें।"
                : "Contact us to enquire about Maa Baglamukhi pooja, havan and traditional ritual arrangements."}
            </p>

            <Link
              href="/booking"
              className="mt-9 inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#d6ad62] to-[#f0d18e] px-8 py-4 text-sm font-bold text-[#21170f] transition hover:-translate-y-1"
            >
              {isHindi ? "अभी पूछताछ करें" : "Enquire Now"}
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
