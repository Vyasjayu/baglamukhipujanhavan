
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
  Sun,
  MessageCircle,
  CircleHelp,
  ScrollText,
  Users,
  CheckCircle2,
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
      ".scroll-reveal, .scroll-card, .reveal-left, .reveal-right"
    );

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const element = entry.target as HTMLElement;

          if (entry.isIntersecting) {
            element.classList.add("is-visible");
          } else {
            element.classList.remove("is-visible");
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -35px 0px",
      }
    );

    elements.forEach((element, index) => {
      element.style.transitionDelay = `${(index % 3) * 70}ms`;
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const poojaCards = [
    {
      icon: Flower2,
      number: "01",
      title: isHindi ? "माँ बगलामुखी पूजा" : "Maa Baglamukhi Pooja",
      description: isHindi
        ? "माँ बगलामुखी की आराधना, संकल्प और पारंपरिक पूजा विधियों की जानकारी प्राप्त करें।"
        : "Learn about traditional worship practices, sankalp and the spiritual significance of Maa Baglamukhi.",
      points: isHindi
        ? ["पूजा विधि एवं सामग्री", "संकल्प की जानकारी", "आयोजन संबंधी चर्चा"]
        : ["Pooja procedure and materials", "Sankalp information", "Ceremony arrangements"],
    },
    {
      icon: Flame,
      number: "02",
      title: isHindi ? "बगलामुखी हवन" : "Baglamukhi Havan",
      description: isHindi
        ? "वैदिक मंत्रोच्चार, अग्नि और पारंपरिक विधि से जुड़े हवन के महत्व को जानें।"
        : "Understand the traditional significance of havan, sacred fire rituals and Vedic mantra recitation.",
      points: isHindi
        ? ["हवन की पारंपरिक विधि", "मंत्र एवं आहुति", "आयोजन की जानकारी"]
        : ["Traditional havan procedure", "Mantras and offerings", "Arrangement information"],
    },
    {
      icon: Sparkles,
      number: "03",
      title: isHindi ? "विशेष अनुष्ठान" : "Special Anushthan",
      description: isHindi
        ? "विशेष धार्मिक अवसरों और व्यक्तिगत संकल्प के अनुसार अनुष्ठान की जानकारी प्राप्त करें।"
        : "Explore traditional religious observances for special occasions and personal sankalp.",
      points: isHindi
        ? ["अनुष्ठान की जानकारी", "अवधि एवं प्रक्रिया", "आवश्यकतानुसार चर्चा"]
        : ["Anushthan information", "Duration and procedure", "Personal requirements"],
    },
    {
      icon: BookOpen,
      number: "04",
      title: isHindi ? "मंत्र जाप" : "Mantra Jaap",
      description: isHindi
        ? "माँ बगलामुखी की उपासना और मंत्र जाप से जुड़ी पारंपरिक जानकारी प्राप्त करें।"
        : "Learn about traditional mantra recitation practices associated with Maa Baglamukhi.",
      points: isHindi
        ? ["मंत्र जाप की जानकारी", "जाप संकल्प", "पारंपरिक उपासना"]
        : ["Mantra recitation", "Jaap sankalp", "Traditional worship"],
    },
    {
      icon: Sun,
      number: "05",
      title: isHindi ? "गृह शांति पूजा" : "Griha Shanti Pooja",
      description: isHindi
        ? "घर में पारंपरिक गृह शांति पूजा और धार्मिक आयोजन की जानकारी प्राप्त करें।"
        : "Explore traditional Griha Shanti worship practices and religious ceremonies at home.",
      points: isHindi
        ? ["पूजा की जानकारी", "आवश्यक सामग्री", "आयोजन संबंधी चर्चा"]
        : ["Pooja information", "Required materials", "Arrangement details"],
    },
    {
      icon: ShieldCheck,
      number: "06",
      title: isHindi ? "नवग्रह शांति पूजा" : "Navgraha Shanti Pooja",
      description: isHindi
        ? "नवग्रह शांति से जुड़ी पारंपरिक पूजा पद्धति और धार्मिक महत्व जानें।"
        : "Learn about traditional Navgraha Shanti worship practices and their religious significance.",
      points: isHindi
        ? ["पारंपरिक पूजा विधि", "संकल्प संबंधी जानकारी", "पूजा आयोजन"]
        : ["Traditional worship", "Sankalp information", "Ceremony arrangements"],
    },
  ];

  const features = [
    {
      icon: Landmark,
      title: isHindi ? "धार्मिक परंपरा" : "Spiritual Heritage",
      description: isHindi
        ? "माँ बगलामुखी की उपासना और पीताम्बरा परंपरा से जुड़ी धार्मिक मान्यताओं को जानें।"
        : "Explore the worship traditions, Pitambara heritage and religious beliefs associated with Maa Baglamukhi.",
    },
    {
      icon: BookOpen,
      title: isHindi ? "धार्मिक जानकारी" : "Religious Knowledge",
      description: isHindi
        ? "पूजा, हवन, मंत्र जाप और दस महाविद्याओं के स्वरूपों के बारे में जानकारी।"
        : "Find useful information about pooja, havan, mantra jaap and the ten Dasha Mahavidyas.",
    },
    {
      icon: HandHeart,
      title: isHindi ? "श्रद्धा और समर्पण" : "Faith & Devotion",
      description: isHindi
        ? "भक्ति, श्रद्धा, साधना और आध्यात्मिक चिंतन को समर्पित एक स्थान।"
        : "A dedicated space for devotion, faith, spiritual practice and reflection.",
    },
  ];

  const steps = [
    {
      number: "01",
      icon: BookOpen,
      title: isHindi ? "जानकारी प्राप्त करें" : "Explore Information",
      description: isHindi
        ? "पूजा, हवन और अनुष्ठान के बारे में उपलब्ध जानकारी पढ़ें।"
        : "Read about the listed pooja, havan and traditional ceremonies.",
    },
    {
      number: "02",
      icon: CalendarDays,
      title: isHindi ? "पूछताछ साझा करें" : "Submit Your Enquiry",
      description: isHindi
        ? "अपना नाम, संपर्क विवरण और पूजा संबंधी आवश्यकता साझा करें।"
        : "Share your name, contact details and pooja requirements.",
    },
    {
      number: "03",
      icon: MessageCircle,
      title: isHindi ? "व्यवस्था पर चर्चा करें" : "Discuss Arrangements",
      description: isHindi
        ? "तिथि, उपलब्धता और आयोजन संबंधी जानकारी प्राप्त करें।"
        : "Discuss availability, preferred dates and other arrangements.",
    },
  ];

  const mahavidyas = [
    {
      name: "माँ काली",
      english: "Maa Kali",
      image: "/images/kali.jpg",
      description: isHindi
        ? "शक्ति, समय और परिवर्तन के दिव्य स्वरूप का प्रतीक।"
        : "A divine representation associated with power, time and transformation.",
    },
    {
      name: "माँ तारा",
      english: "Maa Tara",
      image: "/images/tara.jpg",
      description: isHindi
        ? "करुणा, ज्ञान और मार्गदर्शन से जुड़ा दिव्य स्वरूप।"
        : "A divine form associated with compassion, wisdom and guidance.",
    },
    {
      name: "माँ त्रिपुर सुंदरी",
      english: "Maa Tripura Sundari",
      image: "/images/tripura-sundari.jpg",
      description: isHindi
        ? "सौंदर्य, चेतना और दिव्य संतुलन का स्वरूप।"
        : "A form associated with beauty, consciousness and divine harmony.",
    },
    {
      name: "माँ भुवनेश्वरी",
      english: "Maa Bhuvaneshwari",
      image: "/images/Bhuvaneshwari.jpg",
      description: isHindi
        ? "समस्त सृष्टि और ब्रह्मांडीय चेतना की अधिष्ठात्री।"
        : "The divine form associated with the universe and cosmic consciousness.",
    },
    {
      name: "माँ भैरवी",
      english: "Maa Bhairavi",
      image: "/images/Bhairavi.jpg",
      description: isHindi
        ? "शक्ति, तपस्या और आध्यात्मिक अनुशासन का स्वरूप।"
        : "A divine form associated with energy, austerity and spiritual discipline.",
    },
    {
      name: "माँ छिन्नमस्ता",
      english: "Maa Chhinnamasta",
      image: "/images/Chhinnamasta.jpg",
      description: isHindi
        ? "त्याग, आत्मबल और दिव्य चेतना का प्रतीक।"
        : "A symbolic representation of sacrifice, inner strength and awareness.",
    },
    {
      name: "माँ धूमावती",
      english: "Maa Dhumavati",
      image: "/images/Dhumavati.jpg",
      description: isHindi
        ? "वैराग्य, अनुभव और जीवन के गहन सत्य का स्वरूप।"
        : "A form associated with detachment, experience and deeper truths of life.",
    },
    {
      name: "माँ बगलामुखी",
      english: "Maa Baglamukhi",
      image: "/images/Baglamukhi.jpg",
      description: isHindi
        ? "स्तंभन शक्ति, वाणी और आत्मसंयम से जुड़ा दिव्य स्वरूप।"
        : "A divine form traditionally associated with stambhana, speech and restraint.",
    },
    {
      name: "माँ मातंगी",
      english: "Maa Matangi",
      image: "/images/Matangi.jpg",
      description: isHindi
        ? "ज्ञान, कला, संगीत और वाणी की दिव्य शक्ति।"
        : "A divine form associated with knowledge, arts, music and expression.",
    },
    {
      name: "माँ कमला",
      english: "Maa Kamala",
      image: "/images/Kamala.jpg",
      description: isHindi
        ? "समृद्धि, सौभाग्य और दिव्य कृपा का स्वरूप।"
        : "A divine form associated with prosperity, auspiciousness and grace.",
    },
  ];

  const informationItems = [
    {
      icon: CalendarDays,
      title: isHindi ? "तिथि और समय" : "Date & Timing",
      text: isHindi
        ? "पूछताछ करते समय अपनी पसंदीदा तिथि और समय बताएं। उपलब्धता अलग से तय होगी।"
        : "Mention your preferred date and timing. Availability will be discussed separately.",
    },
    {
      icon: ScrollText,
      title: isHindi ? "पूजा का प्रकार" : "Type of Ceremony",
      text: isHindi
        ? "पूजा, हवन, मंत्र जाप या विशेष अनुष्ठान में से अपनी आवश्यकता बताएं।"
        : "Clearly mention whether you are enquiring about pooja, havan, mantra jaap or anushthan.",
    },
    {
      icon: Users,
      title: isHindi ? "व्यक्तिगत आवश्यकताएँ" : "Personal Requirements",
      text: isHindi
        ? "किसी विशेष अवसर या परिवार के संकल्प के लिए पूजा है, तो जानकारी साझा करें।"
        : "If the ceremony is for a particular occasion or family sankalp, share those details.",
    },
    {
      icon: MessageCircle,
      title: isHindi ? "पहले जानकारी प्राप्त करें" : "Ask Before You Confirm",
      text: isHindi
        ? "प्रक्रिया, सामग्री और आयोजन की आवश्यकताओं पर पहले चर्चा कर लें।"
        : "Discuss the procedure, materials and arrangements before confirming.",
    },
  ];

  const faqs = [
    {
      question: isHindi
        ? "माँ बगलामुखी पूजा के लिए पूछताछ कैसे करें?"
        : "How can I enquire about Maa Baglamukhi Pooja?",
      answer: isHindi
        ? "बुकिंग पेज पर जाकर अपना नाम, मोबाइल नंबर, पूजा का प्रकार और आवश्यकता साझा करें। इसके बाद आगे की जानकारी और व्यवस्था के संबंध में चर्चा की जा सकती है।"
        : "Visit the booking page and share your name, mobile number, preferred pooja and requirements. You can then discuss further information and arrangements.",
    },
    {
      question: isHindi
        ? "क्या पूजा और हवन दोनों के लिए पूछताछ कर सकते हैं?"
        : "Can I enquire about both pooja and havan?",
      answer: isHindi
        ? "हाँ, आप माँ बगलामुखी पूजा, हवन, मंत्र जाप और अन्य सूचीबद्ध धार्मिक अनुष्ठानों के संबंध में पूछताछ कर सकते हैं।"
        : "Yes. You can enquire about Maa Baglamukhi Pooja, havan, mantra jaap and other listed religious ceremonies.",
    },
    {
      question: isHindi
        ? "पूजा के लिए कौन-सी जानकारी देनी होगी?"
        : "What details should I provide?",
      answer: isHindi
        ? "आप अपना नाम, मोबाइल नंबर, पूजा का प्रकार, पसंदीदा तिथि और कोई विशेष आवश्यकता साझा कर सकते हैं।"
        : "You can provide your name, mobile number, preferred pooja, preferred date and any special requirements.",
    },
    {
      question: isHindi
        ? "क्या पूजा की निश्चित कीमत वेबसाइट पर दी गई है?"
        : "Are fixed pooja prices listed?",
      answer: isHindi
        ? "पूजा और अनुष्ठान की व्यवस्था के अनुसार जानकारी अलग हो सकती है। संबंधित विवरण पूछताछ के समय प्राप्त करें।"
        : "Details may vary depending on the ceremony and arrangements. Please enquire for relevant information.",
    },
    {
      question: isHindi
        ? "क्या मैं अपनी पसंद की तिथि बता सकता हूँ?"
        : "Can I request a preferred date?",
      answer: isHindi
        ? "हाँ, आप बुकिंग फॉर्म में अपनी पसंद की तिथि बता सकते हैं। उपलब्धता और पुष्टि अलग से चर्चा के बाद होगी।"
        : "Yes, you can mention your preferred date in the booking form. Availability will be discussed separately.",
    },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#100904] text-[#f3e4ca]">
      <Header />

      <main ref={mainRef}>
        {/* HERO */}
        <section className="hero-section relative isolate flex min-h-[590px] items-center overflow-hidden border-b border-[#d6ad62]/20 sm:min-h-[650px] lg:min-h-[690px]">
          <div className="absolute inset-0 -z-30">
            <img
              src="/images/baglamukhi.jpg"
              alt="Maa Baglamukhi"
              fetchPriority="high"
              className="hero-image h-full w-full object-cover object-center"
            />
          </div>

          <div className="absolute inset-0 -z-20 bg-[#100904]/55" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#100904]/95 via-[#100904]/80 to-[#100904]/35" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#100904] via-transparent to-[#100904]/20" />
          <div className="pointer-events-none absolute -right-20 top-20 -z-10 h-80 w-80 rounded-full bg-[#d6ad62]/15 blur-[120px]" />

          <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
            <div className="hero-content max-w-4xl text-center lg:text-left">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d6ad62]/40 bg-[#100904]/65 px-4 py-2 backdrop-blur-xl">
                <Sparkles size={15} className="text-[#e6c27d]" />
                <span className="text-[10px] font-semibold tracking-[0.18em] text-[#f0d18e] sm:text-xs">
                  {t.announcement}
                </span>
              </div>

              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#e6c27d] sm:text-sm">
                {isHindi
                  ? "श्री पीताम्बरा धाम में आपका स्वागत है"
                  : "WELCOME TO SHRI PITAMBARA DHAM"}
              </p>

              <h1 className="font-[var(--font-playfair)] text-4xl font-bold leading-[1.2] text-[#fff3df] drop-shadow-2xl sm:text-5xl md:text-6xl lg:text-7xl">
                {t.heroTitle}
              </h1>

              <div className="mx-auto mt-5 flex items-center justify-center gap-3 lg:mx-0 lg:justify-start">
                <span className="h-px w-12 bg-[#d6ad62]" />
                <Flower2 size={19} className="text-[#e6c27d]" />
                <span className="h-px w-12 bg-[#d6ad62]" />
              </div>

              <p className="mx-auto mt-5 max-w-3xl text-sm leading-7 text-[#f0e1c9]/95 sm:text-base sm:leading-8 lg:mx-0">
                {t.heroDescription}
              </p>

              <p className="mx-auto mt-3 max-w-2xl text-xs leading-6 text-[#d6c5aa] sm:text-sm lg:mx-0">
                {isHindi
                  ? "माँ बगलामुखी की उपासना, दस महाविद्याओं के दिव्य स्वरूप और पारंपरिक पूजा एवं हवन विधियों के बारे में जानें।"
                  : "Discover the spiritual traditions of Maa Baglamukhi, the ten divine forms of Dasha Mahavidya and traditional pooja and havan practices."}
              </p>

              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap lg:justify-start">
                <Link
                  href="/pooja-havan"
                  className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#d6ad62] to-[#f0d18e] px-8 py-3.5 text-sm font-bold text-[#21170f] shadow-[0_8px_35px_rgba(214,173,98,0.25)] transition duration-300 hover:-translate-y-1"
                >
                  {t.exploreButton}
                  <ArrowUpRight size={18} />
                </Link>

                <Link
                  href="/booking"
                  className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[#e6c27d]/60 bg-[#100904]/55 px-8 py-3.5 text-sm font-semibold text-[#f0d18e] backdrop-blur-md transition duration-300 hover:bg-[#d6ad62]/15"
                >
                  {t.bookButton}
                  <ArrowRight size={18} />
                </Link>
              </div>

              <div className="mx-auto mt-9 grid max-w-2xl grid-cols-3 border-t border-[#d6ad62]/30 pt-5 lg:mx-0">
                <div className="text-center lg:text-left">
                  <p className="font-[var(--font-playfair)] text-3xl text-[#f0d18e] sm:text-4xl">ॐ</p>
                  <p className="mt-1 text-[10px] text-[#f0e1c9]/80 sm:text-xs">
                    {isHindi ? "पवित्र परंपरा" : "Sacred Tradition"}
                  </p>
                </div>
                <div className="border-x border-[#d6ad62]/20 text-center">
                  <p className="font-[var(--font-playfair)] text-3xl text-[#f0d18e] sm:text-4xl">माँ</p>
                  <p className="mt-1 text-[10px] text-[#f0e1c9]/80 sm:text-xs">
                    {isHindi ? "दिव्य कृपा" : "Divine Grace"}
                  </p>
                </div>
                <div className="text-center lg:text-left">
                  <p className="font-[var(--font-playfair)] text-3xl text-[#f0d18e] sm:text-4xl">पूजा</p>
                  <p className="mt-1 text-[10px] text-[#f0e1c9]/80 sm:text-xs">
                    {isHindi ? "वैदिक अनुष्ठान" : "Vedic Rituals"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-[#d6ad62]/70 md:flex">
            <span className="h-px w-10 bg-[#d6ad62]/40" />
            <span className="text-[9px] tracking-[0.4em]">NALKHEDA DHAM</span>
            <span className="h-px w-10 bg-[#d6ad62]/40" />
          </div>
        </section>

        {/* INTRO STRIP */}
        <section className="scroll-reveal relative z-10 mx-auto -mt-1 max-w-7xl px-5 sm:px-8">
          <div className="grid overflow-hidden rounded-2xl border border-[#d6ad62]/20 bg-gradient-to-r from-[#21170f] via-[#2a1c10] to-[#21170f] sm:grid-cols-3">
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
                  className={`flex items-center gap-3 px-5 py-4 sm:px-6 sm:py-5 ${
                    index !== 2
                      ? "border-b border-[#d6ad62]/15 sm:border-b-0 sm:border-r"
                      : ""
                  }`}
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#d6ad62]/25 bg-[#d6ad62]/10">
                    <Icon size={21} className="text-[#e6c27d]" />
                  </div>
                  <div>
                    <h3 className="font-[var(--font-playfair)] text-base font-bold text-[#f3e4ca]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs leading-5 text-[#a99a83]">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ABOUT */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-9 px-5 sm:px-8 lg:grid-cols-2 lg:gap-14 lg:px-10">
            <div className="reveal-left relative mx-auto w-full max-w-xl">
              <div className="absolute -inset-2 rounded-[2rem] border border-[#d6ad62]/20" />
              <div className="image-reveal relative overflow-hidden rounded-[1.5rem] border border-[#d6ad62]/30">
                <img
                  src="/images/baglamukhi.jpg"
                  alt="Maa Baglamukhi"
                  loading="lazy"
                  className="h-[330px] w-full object-cover object-center sm:h-[420px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#100904]/95 via-transparent to-[#100904]/10" />
                <div className="absolute bottom-0 left-0 p-6 sm:p-8">
                  <p className="font-[var(--font-playfair)] text-2xl font-bold text-[#f0d18e] sm:text-3xl">
                    माँ बगलामुखी
                  </p>
                  <p className="mt-1.5 text-[10px] tracking-[0.2em] text-[#f3e4ca]/80">
                    PITAMBARA DHAM
                  </p>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-3 flex h-16 w-16 items-center justify-center rounded-full border border-[#d6ad62]/40 bg-[#21170f] shadow-xl sm:-right-5 sm:h-20 sm:w-20">
                <Flower2 size={32} className="text-[#e6c27d]" />
              </div>
            </div>

            <div className="reveal-right">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#d6ad62]">
                {t.aboutLabel}
              </p>

              <h2 className="font-[var(--font-playfair)] text-3xl leading-tight text-[#f3e4ca] sm:text-4xl">
                {t.aboutTitle}
              </h2>

              <div className="my-5 flex items-center gap-3">
                <span className="h-px w-10 bg-[#d6ad62]" />
                <Flower2 size={16} className="text-[#e6c27d]" />
                <span className="h-px w-10 bg-[#d6ad62]/40" />
              </div>

              <p className="text-sm leading-7 text-[#b9a88f] sm:text-base">
                {t.aboutDescription}
              </p>

              <div className="mt-4 space-y-3 text-sm leading-7 text-[#b9a88f]">
                <p>
                  {isHindi
                    ? "माँ बगलामुखी को दस महाविद्याओं में आठवीं महाविद्या के रूप में पूजा जाता है। उनकी उपासना भारतीय शाक्त परंपरा में विशेष स्थान रखती है।"
                    : "Maa Baglamukhi is worshipped as the eighth of the Dasha Mahavidyas. Her worship holds a distinctive place in the Shakta traditions of Hindu spirituality."}
                </p>
                <p>
                  {isHindi
                    ? "माँ बगलामुखी का स्वरूप स्तंभन शक्ति, वाणी पर संयम और आंतरिक स्थिरता से जुड़ा माना जाता है। भक्त उन्हें श्रद्धा और समर्पण के साथ पीताम्बरा देवी के रूप में भी स्मरण करते हैं।"
                    : "Maa Baglamukhi is traditionally associated with stambhana shakti, restraint of speech and inner steadiness. Devotees also remember her as Pitambara Devi with faith and devotion."}
                </p>
                <p>
                  {isHindi
                    ? "उनकी उपासना से जुड़ी परंपराओं में पूजा, हवन, मंत्र जाप और विशेष अनुष्ठान शामिल हैं।"
                    : "Traditional worship practices associated with her include pooja, havan, mantra jaap and special anushthan."}
                </p>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="scroll-card rounded-2xl border border-[#d6ad62]/20 bg-[#21170f] p-4">
                  <Flower2 size={21} className="text-[#d6ad62]" />
                  <h3 className="mt-2 text-sm font-bold text-[#f3e4ca]">
                    {isHindi ? "दिव्य स्वरूप" : "Divine Form"}
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-[#a99a83]">
                    {isHindi ? "दस महाविद्याओं में आठवीं महाविद्या।" : "The eighth form among the Dasha Mahavidyas."}
                  </p>
                </div>
                <div className="scroll-card rounded-2xl border border-[#d6ad62]/20 bg-[#21170f] p-4">
                  <Flame size={21} className="text-[#d6ad62]" />
                  <h3 className="mt-2 text-sm font-bold text-[#f3e4ca]">
                    {isHindi ? "उपासना परंपरा" : "Worship Traditions"}
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-[#a99a83]">
                    {isHindi ? "पूजा, हवन और मंत्र जाप की परंपराएँ।" : "Traditions of pooja, havan and mantra jaap."}
                  </p>
                </div>
              </div>

              <Link
                href="/about"
                className="mt-6 inline-flex min-h-11 items-center gap-3 rounded-full border border-[#d6ad62]/40 px-6 py-2.5 text-sm font-semibold text-[#e6c27d] transition hover:bg-[#d6ad62]/10"
              >
                {t.readMore}
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        {/* SPIRITUAL SIGNIFICANCE */}
        <section className="border-y border-[#d6ad62]/15 bg-[#17110d] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="scroll-reveal">
              <SectionHeading
                eyebrow={isHindi ? "आध्यात्मिक महत्व" : "SPIRITUAL SIGNIFICANCE"}
                title={isHindi ? "माँ बगलामुखी की उपासना का महत्व" : "The Spiritual Significance of Maa Baglamukhi"}
                description={isHindi ? "माँ बगलामुखी की उपासना भारतीय शाक्त परंपरा, साधना और आध्यात्मिक अनुशासन से जुड़ी हुई है।" : "The worship of Maa Baglamukhi is rooted in Shakta traditions, spiritual practice and the discipline of devotion."}
                centered
              />
            </div>

            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: ShieldCheck,
                  title: isHindi ? "स्तंभन शक्ति" : "Stambhana Shakti",
                  text: isHindi ? "परंपरागत मान्यताओं में माँ बगलामुखी की शक्ति को नकारात्मक प्रभावों को रोकने से जोड़ा जाता है।" : "Traditional beliefs associate her power with restraining harmful influences and disruptive activities.",
                },
                {
                  icon: MessageCircle,
                  title: isHindi ? "वाणी पर संयम" : "Restraint of Speech",
                  text: isHindi ? "उनकी उपासना वाणी, विचार और व्यवहार में संयम एवं विवेक के महत्व का स्मरण कराती है।" : "Her worship reminds devotees of the importance of restraint, awareness and discernment in speech and conduct.",
                },
                {
                  icon: Heart,
                  title: isHindi ? "आंतरिक स्थिरता" : "Inner Steadiness",
                  text: isHindi ? "भक्ति और साधना मन को स्थिर रखने तथा आत्मचिंतन करने की प्रेरणा देती है।" : "Devotional practice encourages reflection, steadiness of mind and inner discipline.",
                },
                {
                  icon: Sun,
                  title: isHindi ? "आध्यात्मिक अनुशासन" : "Spiritual Discipline",
                  text: isHindi ? "पूजा, मंत्र जाप और नियमित साधना श्रद्धा, धैर्य और अनुशासन का महत्व दर्शाते हैं।" : "Pooja, mantra recitation and regular practice reflect the values of faith, patience and discipline.",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="scroll-card group rounded-2xl border border-[#d6ad62]/15 bg-gradient-to-b from-[#24190f] to-[#17110d] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#d6ad62]/45 sm:p-6"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#d6ad62]/25 bg-[#d6ad62]/10 transition group-hover:bg-[#d6ad62]/20">
                      <Icon size={23} className="text-[#e6c27d]" />
                    </div>
                    <h3 className="mt-4 font-[var(--font-playfair)] text-lg font-bold text-[#f3e4ca]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#a99a83]">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="scroll-reveal mt-6 rounded-2xl border border-[#d6ad62]/20 bg-[#21170f]/80 p-5 sm:p-6">
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#d6ad62]/10">
                  <BookOpen size={22} className="text-[#d6ad62]" />
                </div>
                <div>
                  <h3 className="font-[var(--font-playfair)] text-lg font-bold text-[#f0d18e]">
                    {isHindi ? "भक्ति और साधना का संदेश" : "The Message of Devotion and Practice"}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#b9a88f]">
                    {isHindi
                      ? "माँ बगलामुखी की आराधना आत्मसंयम, धैर्य, विवेक और मन की एकाग्रता जैसे आध्यात्मिक मूल्यों की याद दिलाती है। पूजा और साधना को श्रद्धा, उचित मार्गदर्शन और पारंपरिक विधि के साथ करना महत्वपूर्ण माना जाता है।"
                      : "Worship of Maa Baglamukhi reminds devotees of spiritual values such as self-restraint, patience, discernment and concentration. Pooja and spiritual practice are traditionally approached with faith, appropriate guidance and respect for established customs."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="scroll-reveal">
              <SectionHeading
                eyebrow={isHindi ? "हमारा परिचय" : "OUR SPIRITUAL SPACE"}
                title={isHindi ? "भक्ति, परंपरा और आध्यात्मिक ज्ञान" : "A Space for Faith, Tradition & Spiritual Knowledge"}
                description={isHindi ? "माँ बगलामुखी की उपासना, पूजा विधियों और आध्यात्मिक परंपराओं के बारे में जानें।" : "Explore the traditions, rituals and spiritual significance associated with Maa Baglamukhi."}
                centered
              />
            </div>

            <div className="mt-9 grid gap-4 md:grid-cols-3">
              {features.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="scroll-card group rounded-2xl border border-[#d6ad62]/15 bg-gradient-to-b from-[#24190f] to-[#17110d] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#d6ad62]/45 hover:shadow-[0_15px_40px_rgba(0,0,0,0.25)] sm:p-7"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#d6ad62]/25 bg-[#d6ad62]/10">
                        <Icon size={24} className="text-[#e6c27d]" />
                      </div>
                      <span className="font-[var(--font-playfair)] text-3xl text-[#d6ad62]/20">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 font-[var(--font-playfair)] text-lg font-bold text-[#f3e4ca]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-[#a99a83]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* DASHA MAHAVIDYA */}
        <section className="border-y border-[#d6ad62]/15 bg-[#17110d] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="scroll-reveal mx-auto max-w-3xl text-center">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#d6ad62]">
                {isHindi ? "दिव्य स्वरूप" : "DIVINE FORMS"}
              </p>
              <h2 className="font-[var(--font-playfair)] text-3xl leading-tight text-[#f3e4ca] sm:text-4xl">
                {isHindi ? "दस महाविद्याओं का परिचय" : "Discover the Dasha Mahavidya"}
              </h2>
              <div className="my-5 flex items-center justify-center gap-3">
                <span className="h-px w-10 bg-[#d6ad62]" />
                <Sparkles size={17} className="text-[#e6c27d]" />
                <span className="h-px w-10 bg-[#d6ad62]/40" />
              </div>
              <p className="text-sm leading-7 text-[#b9a88f] sm:text-base">
                {isHindi
                  ? "दस महाविद्याएँ देवी के दस दिव्य स्वरूपों का प्रतिनिधित्व करती हैं। प्रत्येक स्वरूप का अपना आध्यात्मिक महत्व और उपासना परंपरा है।"
                  : "The Dasha Mahavidyas represent ten divine forms of the Goddess. Each form has its own spiritual significance, symbolism and traditions of worship."}
              </p>
            </div>

            <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
              {mahavidyas.map((item, index) => (
                <Link
                  key={item.english}
                  href="/dashamahavidya"
                  className="scroll-card group relative overflow-hidden rounded-2xl border border-[#d6ad62]/20 bg-[#21170f] transition duration-300 hover:-translate-y-1 hover:border-[#d6ad62]/55 hover:shadow-[0_15px_35px_rgba(0,0,0,0.3)]"
                >
                  <div className="image-reveal relative overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.english}
                      loading="lazy"
                      className="h-36 w-full object-cover object-center sm:h-44 lg:h-48"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#100904] via-[#100904]/10 to-transparent" />
                    <span className="absolute left-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full border border-[#d6ad62]/40 bg-[#100904]/75 text-[10px] font-semibold text-[#f0d18e] backdrop-blur">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <h3 className="font-[var(--font-playfair)] text-sm font-bold text-[#f0d18e] sm:text-base">
                        {isHindi ? item.name : item.english}
                      </h3>
                    </div>
                  </div>
                  <div className="p-3 sm:p-3.5">
                    <p className="text-[11px] leading-5 text-[#a99a83] sm:text-xs sm:leading-6">
                      {item.description}
                    </p>
                    <div className="mt-3 flex items-center justify-between border-t border-[#d6ad62]/10 pt-2.5">
                      <span className="text-[9px] font-semibold tracking-wider text-[#d6ad62] sm:text-[10px]">
                        {isHindi ? "और जानें" : "LEARN MORE"}
                      </span>
                      <ArrowUpRight size={14} className="text-[#d6ad62] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="scroll-reveal mt-8 text-center">
              <Link
                href="/dashamahavidya"
                className="inline-flex min-h-11 items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#d6ad62] to-[#f0d18e] px-7 py-3 text-sm font-bold text-[#21170f] transition hover:-translate-y-1"
              >
                {isHindi ? "दस महाविद्याओं के बारे में विस्तार से जानें" : "Explore All Ten Forms in Detail"}
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        {/* POOJA INTRODUCTION */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-2 lg:gap-12 lg:px-10">
            <div className="reveal-left">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#d6ad62]">
                {isHindi ? "पूजा एवं अनुष्ठान" : "POOJA & RITUALS"}
              </p>
              <h2 className="font-[var(--font-playfair)] text-3xl leading-tight text-[#f3e4ca] sm:text-4xl">
                {isHindi ? "श्रद्धा और पारंपरिक विधि से पूजा-अर्चना" : "Pooja & Worship with Faith and Tradition"}
              </h2>
              <div className="my-5 flex items-center gap-3">
                <span className="h-px w-10 bg-[#d6ad62]" />
                <Flower2 size={16} className="text-[#e6c27d]" />
                <span className="h-px w-10 bg-[#d6ad62]/40" />
              </div>
              <p className="text-sm leading-7 text-[#b9a88f] sm:text-base">
                {isHindi
                  ? "हिंदू धार्मिक परंपरा में पूजा और हवन का विशेष महत्व है। पूजा के माध्यम से भक्त अपने आराध्य के प्रति श्रद्धा व्यक्त करते हैं, जबकि हवन वैदिक अग्नि अनुष्ठान और मंत्रोच्चार से जुड़ी पवित्र परंपरा है।"
                  : "Pooja and havan hold an important place in Hindu religious traditions. Through pooja, devotees express their reverence towards the Divine, while havan is a sacred Vedic fire ritual associated with offerings and mantra recitation."}
              </p>
              <p className="mt-3 text-sm leading-7 text-[#b9a88f] sm:text-base">
                {isHindi
                  ? "माँ बगलामुखी की उपासना में संकल्प, मंत्र जाप, पूजा सामग्री, आहुति और पारंपरिक अनुष्ठान शामिल हो सकते हैं। आयोजन की प्रक्रिया पूजा के प्रकार और परंपरा के अनुसार तय की जाती है।"
                  : "Worship practices associated with Maa Baglamukhi may include sankalp, mantra recitation, worship materials, offerings and traditional observances. The procedure depends on the type of ceremony and the customs followed."}
              </p>

              <div className="mt-5 space-y-2.5">
                {[
                  isHindi ? "पूजा और हवन की प्रक्रिया की जानकारी" : "Pooja and havan procedure information",
                  isHindi ? "मंत्र जाप एवं संकल्प से संबंधित चर्चा" : "Discussion about mantra jaap and sankalp",
                  isHindi ? "तिथि और आयोजन की आवश्यकताओं पर बातचीत" : "Discussion about dates and ceremony requirements",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 size={17} className="mt-1 shrink-0 text-[#d6ad62]" />
                    <p className="text-sm leading-6 text-[#d5c3a6]">{item}</p>
                  </div>
                ))}
              </div>

              <Link
                href="/pooja-havan"
                className="mt-6 inline-flex min-h-11 items-center gap-3 rounded-full border border-[#d6ad62]/40 px-6 py-2.5 text-sm font-semibold text-[#e6c27d] transition hover:bg-[#d6ad62]/10"
              >
                {isHindi ? "पूजा एवं हवन की जानकारी" : "Explore Pooja & Havan"}
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="reveal-right relative">
              <div className="absolute -inset-2 rounded-[2rem] border border-[#d6ad62]/20" />
              <div className="image-reveal relative overflow-hidden rounded-[1.5rem] border border-[#d6ad62]/30">
                <img
                  src="/images/baglamukhi.jpg"
                  alt="Traditional worship of Maa Baglamukhi"
                  loading="lazy"
                  className="h-[320px] w-full object-cover object-center sm:h-[420px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#100904]/95 via-[#100904]/10 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 sm:p-8">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-[#d6ad62]/30 bg-[#100904]/60">
                    <Flame size={23} className="text-[#e6c27d]" />
                  </div>
                  <h3 className="font-[var(--font-playfair)] text-xl font-bold text-[#f0d18e] sm:text-2xl">
                    {isHindi ? "पूजा एवं हवन परंपरा" : "Pooja & Havan Traditions"}
                  </h3>
                  <p className="mt-1.5 max-w-md text-sm leading-6 text-[#f0e1c9]/80">
                    {isHindi
                      ? "श्रद्धा, मंत्रोच्चार और पारंपरिक विधियों से जुड़ी धार्मिक उपासना।"
                      : "Religious worship rooted in faith, mantra recitation and traditional practices."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* POOJA CARDS */}
        <section className="border-y border-[#d6ad62]/15 bg-[#17110d] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="scroll-reveal">
              <SectionHeading
                eyebrow={t.poojaLabel}
                title={t.poojaTitle}
                description={t.poojaDescription}
                centered
              />
            </div>

            <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {poojaCards.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="scroll-card group relative overflow-hidden rounded-2xl border border-[#d6ad62]/20 bg-gradient-to-b from-[#21170f] to-[#17110d] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#d6ad62]/50 hover:shadow-[0_15px_40px_rgba(0,0,0,0.3)] sm:p-6"
                  >
                    <span className="absolute right-4 top-3 font-[var(--font-playfair)] text-4xl text-[#d6ad62]/10">
                      {item.number}
                    </span>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#d6ad62]/20 bg-[#d6ad62]/10 transition group-hover:bg-[#d6ad62]/20">
                      <Icon size={24} className="text-[#e6c27d]" />
                    </div>
                    <h3 className="mt-5 font-[var(--font-playfair)] text-lg font-bold text-[#f3e4ca]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#a99a83]">
                      {item.description}
                    </p>
                    <div className="mt-4 space-y-2 border-t border-[#d6ad62]/10 pt-4">
                      {item.points.map((point) => (
                        <div key={point} className="flex items-start gap-2">
                          <CircleCheck size={14} className="mt-0.5 shrink-0 text-[#d6ad62]" />
                          <p className="text-xs leading-5 text-[#c7b69a]">{point}</p>
                        </div>
                      ))}
                    </div>
                    <Link
                      href="/pooja-havan"
                      className="mt-5 inline-flex min-h-9 items-center gap-2 text-sm font-semibold text-[#d6ad62] transition hover:text-[#f0d18e]"
                    >
                      {t.learnMore}
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                );
              })}
            </div>

            <div className="scroll-reveal mt-7 text-center">
              <Link
                href="/pooja-havan"
                className="inline-flex min-h-11 items-center justify-center gap-3 rounded-full border border-[#d6ad62]/40 px-7 py-3 text-sm font-semibold text-[#e6c27d] transition hover:bg-[#d6ad62]/10"
              >
                {t.viewAll}
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="scroll-reveal">
              <SectionHeading
                eyebrow={isHindi ? "सरल प्रक्रिया" : "SIMPLE PROCESS"}
                title={isHindi ? "पूजा संबंधी पूछताछ कैसे करें?" : "How to Make a Pooja Enquiry?"}
                description={isHindi ? "पूजा और हवन से जुड़ी जानकारी प्राप्त करने के लिए आसान प्रक्रिया।" : "A simple way to enquire about pooja and havan arrangements."}
                centered
              />
            </div>

            <div className="mt-9 grid gap-4 md:grid-cols-3">
              {steps.map((step, index) => {
                const Icon = step.icon;

                return (
                  <div
                    key={step.number}
                    className="scroll-card relative rounded-2xl border border-[#d6ad62]/20 bg-[#1b120b] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#d6ad62]/40"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-[var(--font-playfair)] text-4xl text-[#d6ad62]/25">
                        {step.number}
                      </span>
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#d6ad62]/25 bg-[#d6ad62]/10">
                        <Icon size={22} className="text-[#d6ad62]" />
                      </div>
                    </div>
                    <h3 className="mt-5 font-[var(--font-playfair)] text-lg font-bold text-[#f3e4ca]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#a99a83]">
                      {step.description}
                    </p>
                    {index !== 2 && (
                      <ChevronRight size={19} className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-[#d6ad62]/30 bg-[#21170f] p-0.5 text-[#d6ad62] md:block" />
                    )}
                  </div>
                );
              })}
            </div>

            <div className="scroll-reveal mt-7 text-center">
              <Link
                href="/booking"
                className="inline-flex min-h-11 items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#d6ad62] to-[#f0d18e] px-7 py-3 text-sm font-bold text-[#21170f] transition hover:-translate-y-1"
              >
                {isHindi ? "पूछताछ शुरू करें" : "Start Your Enquiry"}
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        {/* HELPFUL INFORMATION */}
        <section className="border-y border-[#d6ad62]/15 bg-[#17110d] py-16 sm:py-18">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="scroll-reveal">
              <SectionHeading
                eyebrow={isHindi ? "उपयोगी जानकारी" : "HELPFUL INFORMATION"}
                title={isHindi ? "पूजा से पहले जानने योग्य बातें" : "Things to Know Before Your Pooja"}
                description={isHindi ? "पूजा संबंधी पूछताछ को आसान बनाने के लिए कुछ महत्वपूर्ण सुझाव।" : "A few useful points to help you prepare for your pooja enquiry."}
                centered
              />
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {informationItems.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="scroll-card flex gap-4 rounded-2xl border border-[#d6ad62]/15 bg-[#21170f] p-5 transition hover:border-[#d6ad62]/40 sm:p-6"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#d6ad62]/25 bg-[#d6ad62]/10">
                      <Icon size={21} className="text-[#d6ad62]" />
                    </div>
                    <div>
                      <h3 className="font-[var(--font-playfair)] text-base font-bold text-[#f3e4ca]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-6 text-[#a99a83]">
                        {item.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* DEVOTIONAL QUOTE */}
        <section className="scroll-reveal px-5 py-14 sm:px-8 sm:py-18">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[1.8rem] border border-[#d6ad62]/25 bg-gradient-to-br from-[#2a1c10] via-[#1b120b] to-[#100904] px-6 py-12 text-center sm:px-12 sm:py-14">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#d6ad62]/10 blur-[100px]" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#d6ad62]/10 blur-[100px]" />

            <div className="relative mx-auto max-w-3xl">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#d6ad62]/30 bg-[#d6ad62]/10">
                <Quote size={26} className="text-[#e6c27d]" />
              </div>
              <p className="mt-6 font-[var(--font-playfair)] text-xl leading-relaxed text-[#f0d18e] sm:text-2xl md:text-3xl">
                {isHindi
                  ? "श्रद्धा, भक्ति और माँ के चरणों में समर्पण ही आध्यात्मिक यात्रा का आधार है।"
                  : "Faith, devotion and surrender at the feet of the Divine form the foundation of a spiritual journey."}
              </p>
              <div className="mx-auto mt-5 flex items-center justify-center gap-3">
                <span className="h-px w-10 bg-[#d6ad62]/50" />
                <Flower2 size={16} className="text-[#d6ad62]" />
                <span className="h-px w-10 bg-[#d6ad62]/50" />
              </div>
              <p className="mt-3 text-xs tracking-[0.25em] text-[#a99a83]">
                {isHindi ? "जय माँ बगलामुखी" : "JAI MAA BAGLAMUKHI"}
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-y border-[#d6ad62]/15 bg-[#17110d] py-16 sm:py-20">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <div className="scroll-reveal">
              <SectionHeading
                eyebrow={isHindi ? "सामान्य प्रश्न" : "FREQUENTLY ASKED QUESTIONS"}
                title={isHindi ? "आपके प्रश्नों के उत्तर" : "Frequently Asked Questions"}
                description={isHindi ? "पूजा, हवन और बुकिंग पूछताछ से संबंधित सामान्य जानकारी।" : "Helpful answers about pooja, havan and booking enquiries."}
                centered
              />
            </div>

            <div className="mt-8 space-y-3">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="scroll-card group rounded-2xl border border-[#d6ad62]/20 bg-[#21170f] p-4 transition duration-300 open:border-[#d6ad62]/45 sm:p-5"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <CircleHelp size={19} className="mt-0.5 shrink-0 text-[#d6ad62]" />
                      <h3 className="text-sm font-semibold leading-6 text-[#f3e4ca] sm:text-base">
                        {faq.question}
                      </h3>
                    </div>
                    <ChevronRight size={18} className="shrink-0 text-[#d6ad62] transition-transform duration-300 group-open:rotate-90" />
                  </summary>
                  <div className="ml-8 mt-3 border-t border-[#d6ad62]/15 pt-3">
                    <p className="text-sm leading-7 text-[#b9a88f]">{faq.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="scroll-reveal px-5 py-14 sm:px-8 sm:py-20">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[1.8rem] border border-[#d6ad62]/30 bg-gradient-to-br from-[#2a1c10] via-[#1b120b] to-[#100904] px-6 py-12 text-center shadow-2xl sm:px-12 sm:py-14">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#d6ad62]/10 blur-[100px]" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#d6ad62]/10 blur-[100px]" />

            <div className="relative">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#d6ad62]/30 bg-[#d6ad62]/10">
                <Heart size={26} className="text-[#e6c27d]" />
              </div>

              <p className="mt-5 text-xs font-semibold tracking-[0.25em] text-[#d6ad62]">
                {isHindi ? "जय माँ बगलामुखी" : "JAI MAA BAGLAMUKHI"}
              </p>

              <h2 className="mx-auto mt-4 max-w-3xl font-[var(--font-playfair)] text-2xl font-bold leading-tight text-[#f3e4ca] sm:text-4xl">
                {isHindi ? "माँ बगलामुखी की पूजा के लिए संपर्क करें" : "Explore the Sacred Traditions of Maa Baglamukhi"}
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#b9a88f] sm:text-base">
                {isHindi
                  ? "पूजा, हवन, मंत्र जाप और विशेष अनुष्ठान से संबंधित जानकारी प्राप्त करने के लिए अपनी पूछताछ साझा करें।"
                  : "Share your enquiry to learn more about pooja, havan, mantra jaap and special traditional ceremonies."}
              </p>

              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="/booking"
                  className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#d6ad62] to-[#f0d18e] px-8 py-3.5 text-sm font-bold text-[#21170f] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(214,173,98,0.25)]"
                >
                  {t.bookNow}
                  <ArrowUpRight size={18} />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[#d6ad62]/45 px-8 py-3.5 text-sm font-semibold text-[#f0d18e] transition duration-300 hover:bg-[#d6ad62]/10"
                >
                  {isHindi ? "संपर्क करें" : "Contact Us"}
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />

      <style jsx global>{`
        .scroll-reveal,
        .scroll-card,
        .reveal-left,
        .reveal-right {
          opacity: 0;
          visibility: hidden;
          transform: translate3d(0, 28px, 0);
          transition:
            opacity 700ms cubic-bezier(0.22, 1, 0.36, 1),
            transform 700ms cubic-bezier(0.22, 1, 0.36, 1),
            visibility 700ms ease;
          will-change: opacity, transform;
        }

        .reveal-left {
          transform: translate3d(-40px, 0, 0);
        }

        .reveal-right {
          transform: translate3d(40px, 0, 0);
        }

        .scroll-reveal.is-visible,
        .scroll-card.is-visible,
        .reveal-left.is-visible,
        .reveal-right.is-visible {
          opacity: 1;
          visibility: visible;
          transform: translate3d(0, 0, 0);
        }

        .scroll-card {
          transition:
            opacity 700ms cubic-bezier(0.22, 1, 0.36, 1),
            transform 700ms cubic-bezier(0.22, 1, 0.36, 1),
            visibility 700ms ease,
            border-color 300ms ease,
            box-shadow 300ms ease;
        }

        .scroll-card:hover {
          border-color: rgba(214, 173, 98, 0.55);
        }

        .image-reveal {
          overflow: hidden;
          isolation: isolate;
        }

        .image-reveal img {
          transition: transform 800ms cubic-bezier(0.22, 1, 0.36, 1);
        }

        .image-reveal:hover img {
          transform: scale(1.045);
        }

        .hero-content {
          animation: heroEntrance 900ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .hero-image {
          animation: heroImageEntrance 1.5s ease-out both;
        }

        details summary::-webkit-details-marker {
          display: none;
        }

        details summary {
          cursor: pointer;
        }

        @keyframes heroEntrance {
          from {
            opacity: 0;
            transform: translate3d(0, 22px, 0);
          }
          to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }

        @keyframes heroImageEntrance {
          from {
            opacity: 0.65;
            transform: scale(1.045);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @media (max-width: 640px) {
          .scroll-reveal,
          .scroll-card,
          .reveal-left,
          .reveal-right {
            transform: translate3d(0, 22px, 0);
            transition-duration: 600ms;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .scroll-reveal,
          .scroll-card,
          .reveal-left,
          .reveal-right,
          .hero-content,
          .hero-image {
            opacity: 1 !important;
            visibility: visible !important;
            transform: none !important;
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </div>
  );
}
