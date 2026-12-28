
"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Flower2,
  ShieldCheck,
  Sparkles,
  Flame,
  Star,
  Sun,
  ChevronRight,
  BookOpen,
  Heart,
  HandHeart,
  CalendarDays,
  Crown,
  Lightbulb,
  Quote,
  Plus,
  Minus,
  ScrollText,
  CircleCheck,
  Users,
  BookMarked,
  Flower,
  Gem,
} from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SectionHeading from "@/components/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";

/* =========================================
   SCROLL REVEAL COMPONENT
========================================= */

function Reveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right" | "zoom";
  className?: string;
}) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("reveal-visible");
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -45px 0px",
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={elementRef}
      className={`reveal-element reveal-${direction} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* =========================================
   ABOUT PAGE
========================================= */

export default function AboutPage() {
  const { lang, t } = useLanguage();
  const hindi = lang === "hi";

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const mahavidyaDetails = [
    {
      icon: Crown,
      number: "01",
      title: hindi ? "दस महाविद्याओं में स्थान" : "Among the Dashamahavidyas",
      subtitle: hindi ? "आठवीं महाविद्या" : "The Eighth Mahavidya",
      description: hindi
        ? "माँ बगलामुखी को दस महाविद्याओं में आठवीं महाविद्या के रूप में जाना जाता है। दस महाविद्याएँ देवी शक्ति के विभिन्न दिव्य स्वरूपों का प्रतिनिधित्व करती हैं। माँ बगलामुखी की उपासना भारतीय शाक्त और तांत्रिक परंपराओं में विशेष महत्व रखती है।"
        : "Maa Baglamukhi is traditionally revered as the eighth of the ten Mahavidyas. These ten forms represent different divine expressions of Shakti. Her worship holds a distinctive place in Shakta and Tantric spiritual traditions.",
      detail: hindi
        ? "शक्ति उपासना की विशिष्ट परंपरा"
        : "A distinctive tradition of Shakti worship",
    },
    {
      icon: Sun,
      number: "02",
      title: hindi ? "पीताम्बरा स्वरूप" : "The Pitambara Form",
      subtitle: hindi ? "पीले रंग से जुड़ी परंपरा" : "The Sacred Yellow Tradition",
      description: hindi
        ? "माँ बगलामुखी को पीताम्बरा देवी के नाम से भी जाना जाता है। उनकी पारंपरिक उपासना में पीले वस्त्र, पीले पुष्प और पीली पूजा सामग्री का विशेष उल्लेख मिलता है। पीला रंग भारतीय धार्मिक परंपराओं में शुभता, श्रद्धा और आध्यात्मिक भाव से जुड़ा माना जाता है।"
        : "Maa Baglamukhi is also known as Pitambara Devi. Traditional worship often includes yellow clothing, flowers and devotional offerings. In Indian religious traditions, yellow is commonly associated with auspiciousness, faith and spiritual devotion.",
      detail: hindi
        ? "श्रद्धा और शुभता का प्रतीक"
        : "A symbol of faith and auspiciousness",
    },
    {
      icon: ShieldCheck,
      number: "03",
      title: hindi ? "स्तम्भन शक्ति" : "Stambhana Shakti",
      subtitle: hindi ? "नियंत्रण और स्थिरता का भाव" : "Restraint and Stillness",
      description: hindi
        ? "धार्मिक मान्यताओं में माँ बगलामुखी की शक्ति को स्तम्भन से जोड़ा जाता है। स्तम्भन का आध्यात्मिक अर्थ नकारात्मक प्रभावों, अनुचित वाणी और अशांत परिस्थितियों को नियंत्रित करने की भावना से समझा जाता है।"
        : "Traditional beliefs associate Maa Baglamukhi with Stambhana, a spiritual concept of restraint and stillness. It is understood in devotional traditions as the ability to bring control over negative influences, harmful speech and disturbing circumstances.",
      detail: hindi
        ? "संयम और आत्मनियंत्रण का संदेश"
        : "A message of restraint and self-control",
    },
  ];

  const features = [
    {
      icon: ShieldCheck,
      number: "01",
      title: hindi ? "आध्यात्मिक परंपरा" : "Spiritual Tradition",
      description: hindi
        ? "माँ बगलामुखी की उपासना भारतीय आध्यात्मिक और शाक्त परंपराओं का महत्वपूर्ण हिस्सा है। भक्त माँ के दिव्य स्वरूप का स्मरण, पूजन और आराधना करते आए हैं। उनकी उपासना से जुड़ी धार्मिक मान्यताएँ श्रद्धा, साधना और आत्मिक अनुशासन को महत्व देती हैं।"
        : "The worship of Maa Baglamukhi is an important part of Indian spiritual and Shakta traditions. Devotees have long remembered and worshipped her divine form through prayer and devotional practices. Her worship is associated with faith, spiritual discipline and traditional beliefs.",
      points: hindi
        ? ["शक्ति उपासना की परंपरा", "धार्मिक मान्यताओं का सम्मान", "भक्ति और आध्यात्मिक चिंतन"]
        : ["Tradition of Shakti worship", "Respect for religious beliefs", "Devotion and spiritual reflection"],
    },
    {
      icon: Flame,
      number: "02",
      title: hindi ? "पूजा एवं हवन" : "Pooja & Havan",
      description: hindi
        ? "माँ बगलामुखी की पूजा और हवन पारंपरिक धार्मिक अनुष्ठान हैं। इनमें संकल्प, पूजा सामग्री, मंत्रोच्चार और अग्नि में आहुति जैसी प्रक्रियाएँ शामिल हो सकती हैं। अनुष्ठान की विधि परंपरा और पंडित जी के मार्गदर्शन के अनुसार अलग-अलग हो सकती है।"
        : "Pooja and Havan are traditional devotional rituals associated with Maa Baglamukhi. Depending on the practice, they may include a sankalp, sacred offerings, recitations and fire offerings. The exact procedure can vary according to tradition and the guidance of the priest.",
      points: hindi
        ? ["संकल्प एवं पूजा-अर्चना", "पारंपरिक मंत्रोच्चार", "हवन एवं पूर्णाहुति"]
        : ["Sankalp and devotional worship", "Traditional recitations", "Havan and concluding offerings"],
    },
    {
      icon: Flower2,
      number: "03",
      title: hindi ? "भक्ति एवं साधना" : "Devotion & Sadhana",
      description: hindi
        ? "भक्ति और साधना का मार्ग श्रद्धा, नियमितता तथा सकारात्मक विचारों से जुड़ा है। माँ के भक्त अपनी धार्मिक परंपराओं के अनुसार पूजा, प्रार्थना, मंत्र जाप और ध्यान के माध्यम से आध्यात्मिक जुड़ाव अनुभव करते हैं।"
        : "The path of devotion and sadhana is associated with faith, consistency and positive thoughts. Devotees connect with the Goddess through worship, prayer, mantra recitation and contemplation according to their spiritual traditions.",
      points: hindi
        ? ["श्रद्धापूर्वक प्रार्थना", "नियमित साधना", "आत्मिक चिंतन"]
        : ["Prayer with devotion", "Regular spiritual practice", "Inner reflection"],
    },
  ];

  const rituals = [
    {
      icon: Flower2,
      number: "01",
      title: hindi ? "माँ बगलामुखी पूजा" : "Maa Baglamukhi Pooja",
      description: hindi
        ? "माँ बगलामुखी की पारंपरिक पूजा में भक्तिभाव से देवी का आवाहन, संकल्प, पुष्प अर्पण, दीप प्रज्वलन और पूजा सामग्री के माध्यम से अर्चना की जाती है। पूजा की विधि धार्मिक परंपरा और पंडित जी के मार्गदर्शन के अनुसार निर्धारित की जाती है।"
        : "Traditional Maa Baglamukhi Pooja may include an invocation, sankalp, flower offerings, lighting of lamps and devotional worship with prescribed materials. The procedure is followed according to the relevant religious tradition and the priest's guidance.",
      tags: hindi ? ["पूजा-अर्चना", "संकल्प", "पुष्प अर्पण"] : ["Devotional worship", "Sankalp", "Flower offerings"],
    },
    {
      icon: Flame,
      number: "02",
      title: hindi ? "बगलामुखी हवन" : "Baglamukhi Havan",
      description: hindi
        ? "हवन एक पारंपरिक अग्नि अनुष्ठान है, जिसमें निर्धारित विधि के अनुसार अग्नि प्रज्वलित करके मंत्रोच्चार के साथ आहुतियाँ दी जाती हैं। इसमें हवन कुंड, समिधा और अन्य धार्मिक सामग्री का उपयोग परंपरा के अनुसार किया जाता है।"
        : "Havan is a traditional sacred fire ritual in which offerings are made into the consecrated fire along with prescribed recitations. A havan kund, sacred wood and other ritual materials may be used according to the tradition being followed.",
      tags: hindi ? ["अग्नि अनुष्ठान", "मंत्रोच्चार", "आहुतियाँ"] : ["Sacred fire ritual", "Recitations", "Offerings"],
    },
    {
      icon: BookOpen,
      number: "03",
      title: hindi ? "मंत्र जाप" : "Mantra Jaap",
      description: hindi
        ? "मंत्र जाप माँ की उपासना से जुड़ी एक महत्वपूर्ण आध्यात्मिक प्रक्रिया है। इसमें श्रद्धा और एकाग्रता के साथ निर्धारित मंत्रों का उच्चारण या मानसिक स्मरण किया जाता है। मंत्र और विधि का चयन परंपरा एवं योग्य मार्गदर्शन के अनुसार किया जाना चाहिए।"
        : "Mantra Jaap is an important spiritual practice associated with the worship of the Goddess. It involves the recitation or remembrance of prescribed mantras with faith and concentration. The mantra and method should follow the relevant tradition and qualified guidance.",
      tags: hindi ? ["मंत्र स्मरण", "एकाग्रता", "साधना"] : ["Mantra remembrance", "Concentration", "Sadhana"],
    },
    {
      icon: Sun,
      number: "04",
      title: hindi ? "पीताम्बरा अर्चना" : "Pitambara Archana",
      description: hindi
        ? "पीताम्बरा अर्चना माँ के पीताम्बरा स्वरूप से जुड़ी पारंपरिक पूजा भावना को दर्शाती है। इसमें पीले पुष्प, वस्त्र और अन्य पूजा सामग्री का उपयोग धार्मिक विधि और उपलब्धता के अनुसार किया जा सकता है।"
        : "Pitambara Archana reflects the traditional devotional worship associated with the Pitambara form of the Goddess. Yellow flowers, clothing and other offerings may be used according to the prescribed ritual practice and availability.",
      tags: hindi ? ["पीले पुष्प", "पारंपरिक सामग्री", "अर्चना"] : ["Yellow flowers", "Traditional offerings", "Archana"],
    },
  ];

  const values = [
    {
      icon: Heart,
      title: hindi ? "श्रद्धा और समर्पण" : "Faith & Surrender",
      description: hindi
        ? "उपासना का आधार सच्ची श्रद्धा और समर्पण का भाव है। भक्त अपनी प्रार्थना और पूजा में मन की पवित्रता, विश्वास और विनम्रता को महत्व देते हैं।"
        : "Sincere faith and devotion form the foundation of worship. Devotees value purity of intention, trust and humility in their prayers and spiritual practices.",
    },
    {
      icon: BookMarked,
      title: hindi ? "परंपरा का सम्मान" : "Respect for Tradition",
      description: hindi
        ? "धार्मिक अनुष्ठानों में प्रचलित परंपराओं और विधियों का सम्मान करना महत्वपूर्ण है। सही जानकारी और योग्य मार्गदर्शन से पूजा की प्रक्रिया को समझना आसान होता है।"
        : "Respecting established traditions and procedures is important in devotional rituals. Reliable information and qualified guidance help devotees understand the worship process.",
    },
    {
      icon: HandHeart,
      title: hindi ? "सद्भाव और सकारात्मकता" : "Harmony & Positivity",
      description: hindi
        ? "भक्ति जीवन में सद्भाव, संयम, करुणा और सकारात्मक विचारों को महत्व देने की प्रेरणा देती है। धार्मिक साधना के साथ अच्छे आचरण को भी महत्वपूर्ण माना जाता है।"
        : "Devotion encourages harmony, self-restraint, compassion and positive thinking. Good conduct is also considered an important part of a meaningful spiritual life.",
    },
  ];

  const preparationSteps = [
    {
      icon: CalendarDays,
      title: hindi ? "तिथि और समय" : "Date & Timing",
      description: hindi
        ? "पूजा या हवन के लिए अपनी सुविधा और धार्मिक परंपरा के अनुसार तिथि एवं समय पर विचार करें।"
        : "Consider a suitable date and time for the pooja or havan based on your convenience and religious tradition.",
    },
    {
      icon: Users,
      title: hindi ? "पंडित जी से परामर्श" : "Consult the Priest",
      description: hindi
        ? "अनुष्ठान की विधि, अवधि और आवश्यक सामग्री के संबंध में योग्य पंडित जी से जानकारी लें।"
        : "Discuss the ritual procedure, duration and required materials with an experienced and qualified priest.",
    },
    {
      icon: ScrollText,
      title: hindi ? "अनुष्ठान की जानकारी" : "Ritual Details",
      description: hindi
        ? "अपनी आवश्यकता के अनुसार पूजा का प्रकार और उससे जुड़ी धार्मिक प्रक्रिया पहले समझ लें।"
        : "Understand the type of worship and its associated procedure before making arrangements.",
    },
    {
      icon: Flower,
      title: hindi ? "पूजा सामग्री" : "Pooja Materials",
      description: hindi
        ? "पूजा में उपयोग होने वाली सामग्री की सूची और उसकी व्यवस्था के बारे में पहले जानकारी प्राप्त करें।"
        : "Ask about the list of materials required for the worship and how they should be arranged.",
    },
  ];

  const faqItems = [
    {
      question: hindi ? "माँ बगलामुखी कौन हैं?" : "Who is Maa Baglamukhi?",
      answer: hindi
        ? "माँ बगलामुखी दस महाविद्याओं में आठवीं महाविद्या मानी जाती हैं। उन्हें पीताम्बरा देवी के नाम से भी जाना जाता है। उनकी उपासना भारतीय शाक्त और तांत्रिक परंपराओं में विशेष महत्व रखती है। भक्त श्रद्धा और धार्मिक परंपरा के अनुसार माँ की पूजा-अर्चना करते हैं।"
        : "Maa Baglamukhi is revered as the eighth of the ten Mahavidyas and is also known as Pitambara Devi. Her worship holds a special place in Indian Shakta and Tantric traditions. Devotees worship her according to their faith and religious customs.",
    },
    {
      question: hindi ? "माँ बगलामुखी को पीताम्बरा क्यों कहा जाता है?" : "Why is Maa Baglamukhi called Pitambara?",
      answer: hindi
        ? "पीताम्बरा नाम पीले रंग से जुड़ा हुआ है। माँ की पारंपरिक उपासना में पीले वस्त्र, पीले पुष्प और पीली पूजा सामग्री का विशेष महत्व माना जाता है। इसी धार्मिक परंपरा के कारण माँ को पीताम्बरा देवी कहा जाता है।"
        : "The name Pitambara is associated with the colour yellow. Yellow clothing, flowers and traditional offerings hold special significance in her worship. This association is reflected in the name Pitambara Devi.",
    },
    {
      question: hindi ? "बगलामुखी पूजा और हवन में क्या अंतर है?" : "What is the difference between Pooja and Havan?",
      answer: hindi
        ? "पूजा में पुष्प, दीप, नैवेद्य और मंत्रों के माध्यम से देवी की अर्चना की जाती है। हवन में पवित्र अग्नि में निर्धारित मंत्रों के साथ आहुतियाँ दी जाती हैं। दोनों की विधि और प्रक्रिया अलग हो सकती है तथा अनुष्ठान परंपरा के अनुसार संपन्न किया जाता है।"
        : "Pooja involves devotional offerings such as flowers, lamps, food offerings and prayers. Havan is a sacred fire ritual in which offerings are made into the fire along with prescribed recitations. Their procedures differ and follow the relevant religious tradition.",
    },
    {
      question: hindi ? "क्या हवन के लिए पंडित जी की आवश्यकता होती है?" : "Is a priest required for Baglamukhi Havan?",
      answer: hindi
        ? "पारंपरिक धार्मिक विधि से हवन संपन्न कराने के लिए अनुभवी और योग्य पंडित जी का मार्गदर्शन लेना उचित होता है। पंडित जी अनुष्ठान की विधि, मंत्रोच्चार, सामग्री और अन्य आवश्यक प्रक्रियाओं के बारे में मार्गदर्शन दे सकते हैं।"
        : "For a traditional havan, it is advisable to seek guidance from an experienced and qualified priest. The priest can guide you regarding the procedure, recitations, materials and other necessary arrangements.",
    },
    {
      question: hindi ? "पूजा के लिए कौन-कौन सी सामग्री चाहिए?" : "Which materials are required for the Pooja?",
      answer: hindi
        ? "पूजा सामग्री अनुष्ठान के प्रकार और परंपरा के अनुसार अलग-अलग हो सकती है। सामान्य रूप से पुष्प, दीपक, धूप, नैवेद्य और अन्य पारंपरिक सामग्री का उपयोग किया जा सकता है। सही सूची के लिए पंडित जी से पहले परामर्श करना उचित है।"
        : "The required materials may vary depending on the ritual and tradition. Flowers, lamps, incense, food offerings and other traditional items may be used. It is advisable to confirm the exact list with the priest beforehand.",
    },
    {
      question: hindi ? "पूजा एवं हवन की जानकारी कहाँ प्राप्त कर सकते हैं?" : "Where can I find Pooja and Havan information?",
      answer: hindi
        ? "आप हमारी पूजा एवं हवन सेवा वाले पेज पर जाकर विभिन्न धार्मिक अनुष्ठानों के बारे में जानकारी प्राप्त कर सकते हैं। वहाँ उपलब्ध जानकारी को पढ़कर अपनी आवश्यकता के अनुसार आगे की जानकारी ले सकते हैं।"
        : "You can visit our Pooja & Havan page to explore information about different devotional rituals. Review the available details to understand the services and the next steps.",
    },
  ];

  return (
   <div className="relative isolate min-h-screen overflow-hidden bg-[#160c06] text-[#f3e4ca]">

      {/* BACKGROUND */}

    {/* BRIGHT TEMPLE BACKGROUND */}
    {/* <div className="relative isolate min-h-screen overflow-hidden bg-[#1b1009] text-[#f3e4ca]"> */}
  <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
    <div
      className="absolute -inset-[8%] bg-cover bg-center opacity-100"
      style={{
        backgroundImage: "url('/images/templebg.jpg')",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center center",
        backgroundSize: "cover",
        filter: "brightness(0.82) contrast(1.08) saturate(0.95)",
        animation: "templeBackground 100s ease-in-out infinite alternate",
        willChange: "transform",
      }}
    />

    <div className="absolute inset-0 bg-[#160c06]/45" />
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(214,173,98,0.12),transparent_60%)]" />
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(16,9,4,0.22)_100%)]" />
    <div className="absolute inset-0 bg-gradient-to-b from-[#1b1009]/15 via-transparent to-[#1b1009]/45" />
  </div>

      {/* ANIMATIONS */}
      <style jsx global>{`
        @keyframes templeBackground {
          0% { transform: scale(1.08); }
          50% { transform: scale(1.15); }
          100% { transform: scale(1.2); }
        }

        .reveal-element {
          opacity: 0;
          filter: blur(5px);
          transition:
            opacity 850ms cubic-bezier(0.22, 1, 0.36, 1),
            transform 850ms cubic-bezier(0.22, 1, 0.36, 1),
            filter 850ms cubic-bezier(0.22, 1, 0.36, 1);
          will-change: opacity, transform;
        }

        .reveal-up {
          transform: translate3d(0, 55px, 0);
        }

        .reveal-left {
          transform: translate3d(-55px, 0, 0);
        }

        .reveal-right {
          transform: translate3d(55px, 0, 0);
        }

        .reveal-zoom {
          transform: scale(0.91);
        }

        .reveal-visible {
          opacity: 1;
          filter: blur(0);
          transform: translate3d(0, 0, 0) scale(1);
        }

        .premium-card {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          transition:
            transform 450ms ease,
            border-color 450ms ease,
            box-shadow 450ms ease,
            background-color 450ms ease;
        }

        .premium-card::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;
          opacity: 0;
          background: radial-gradient(
            circle at top right,
            rgba(214, 173, 98, 0.13),
            transparent 60%
          );
          transition: opacity 450ms ease;
        }

        .premium-card:hover {
          transform: translateY(-8px);
          border-color: rgba(214, 173, 98, 0.65);
          box-shadow: 0 20px 55px rgba(0, 0, 0, 0.25);
        }

        .premium-card:hover::before {
          opacity: 1;
        }

        .hero-image {
          transition: transform 900ms cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        .hero-image:hover {
          transform: scale(1.035);
        }

        html {
          scroll-behavior: smooth;
        }

        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
            scroll-behavior: auto !important;
          }

          .reveal-element {
            opacity: 1;
            filter: none;
            transform: none;
          }
        }
      `}</style>

      <div className="relative z-10">
        <Header />

        <main>

          {/* HERO */}
          <section className="relative overflow-hidden border-b border-[#d6ad62]/20">
            <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-[#d6ad62]/10 blur-[100px]" />
            <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#a66d25]/10 blur-[110px]" />

            <div className="relative mx-auto max-w-7xl px-4 py-20 text-center sm:px-8 sm:py-24 lg:py-28">
              <Reveal direction="zoom">
                <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#d6ad62]/35 bg-[#100904]/45 px-5 py-2.5 shadow-lg backdrop-blur-md">
                  <Sparkles size={16} className="text-[#e6c27d]" />
                  <span className="text-[11px] font-bold tracking-[0.22em] text-[#e6c27d] sm:text-xs">
                    {hindi ? "माँ बगलामुखी" : "MAA BAGLAMUKHI"}
                  </span>
                  <Sparkles size={16} className="text-[#e6c27d]" />
                </div>
              </Reveal>

              <Reveal delay={120}>
                <h1 className="font-[var(--font-playfair)] text-4xl font-semibold leading-tight text-[#f8e8c9] drop-shadow-lg sm:text-5xl lg:text-7xl">
                  {hindi ? "माँ बगलामुखी का परिचय" : "About Maa Baglamukhi"}
                </h1>
              </Reveal>

              <Reveal delay={220}>
                <div className="mx-auto mt-6 flex items-center justify-center gap-3">
                  <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#d6ad62]" />
                  <Flower2 size={20} className="text-[#d6ad62]" />
                  <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#d6ad62]" />
                </div>
              </Reveal>

              <Reveal delay={320}>
                <p className="mx-auto mt-6 max-w-3xl text-sm leading-8 text-[#e0cfb4] drop-shadow sm:text-base lg:text-lg">
                  {hindi
                    ? "माँ बगलामुखी के दिव्य स्वरूप, दस महाविद्याओं में उनके स्थान, आध्यात्मिक महत्व और उनसे जुड़ी पारंपरिक पूजा एवं हवन विधियों के बारे में विस्तार से जानें।"
                    : "Discover the divine form of Maa Baglamukhi, her place among the Dashamahavidyas, spiritual significance and the traditional pooja and havan practices associated with her worship."}
                </p>
              </Reveal>

              <Reveal delay={420}>
                <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
                  <Link
                    href="/pooja-havan"
                    className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[#e6c27d]/50 bg-gradient-to-r from-[#d6ad62] to-[#edcf91] px-7 py-3.5 text-sm font-bold text-[#21150a] shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-[#d6ad62]/25"
                  >
                    {hindi ? "पूजा एवं हवन देखें" : "Explore Pooja & Havan"}
                    <ArrowUpRight size={18} />
                  </Link>

                  <a
                    href="#about-details"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#d6ad62]/35 bg-[#100904]/40 px-7 py-3.5 text-sm font-semibold text-[#f3e4ca] backdrop-blur-md transition hover:border-[#d6ad62]/70 hover:bg-[#d6ad62]/10"
                  >
                    {hindi ? "और जानकारी पढ़ें" : "Discover More"}
                    <ChevronRight size={17} />
                  </a>
                </div>
              </Reveal>

              <Reveal delay={520}>
                <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-xs font-medium text-[#d9c29e]">
                  <span className="flex items-center gap-2">
                    <Flower2 size={15} className="text-[#d6ad62]" />
                    {hindi ? "भक्ति" : "Devotion"}
                  </span>
                  <span className="flex items-center gap-2">
                    <Flame size={15} className="text-[#d6ad62]" />
                    {hindi ? "उपासना" : "Worship"}
                  </span>
                  <span className="flex items-center gap-2">
                    <Sun size={15} className="text-[#d6ad62]" />
                    {hindi ? "आध्यात्मिकता" : "Spirituality"}
                  </span>
                </div>
              </Reveal>
            </div>
          </section>

          {/* INTRODUCTION */}
          <section
            id="about-details"
            className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-20 lg:py-24"
          >
            <Reveal direction="left" className="mx-auto w-full max-w-[570px]">
              <div className="relative">
                <div className="absolute -inset-3 rounded-[30px] border border-[#d6ad62]/20" />
                <div className="absolute -inset-1 rounded-[26px] bg-gradient-to-br from-[#d6ad62]/20 via-transparent to-[#d6ad62]/10 blur-xl" />

                <div className="relative overflow-hidden rounded-2xl border border-[#d6ad62]/40 bg-[#21170f] p-2 shadow-2xl shadow-black/40">
                  <img
                    src="/images/baglamukhi.jpg"
                    alt="Maa Baglamukhi"
                    className="hero-image block max-h-[560px] min-h-[300px] w-full rounded-xl object-cover object-center sm:min-h-[400px]"
                  />
                  <div className="pointer-events-none absolute inset-2 rounded-xl border border-white/10" />
                </div>

                <div className="absolute -bottom-5 -right-2 flex items-center gap-3 rounded-xl border border-[#d6ad62]/30 bg-[#21170f]/95 px-4 py-3 shadow-xl backdrop-blur-md sm:-right-5 sm:px-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#d6ad62]/15">
                    <Flower2 size={21} className="text-[#e6c27d]" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#e6c27d]">
                      {hindi ? "दिव्य उपासना" : "Divine Worship"}
                    </p>
                    <p className="mt-0.5 text-[10px] text-[#b9a88f]">
                      {hindi ? "भक्ति और श्रद्धा" : "Faith & Devotion"}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" delay={150}>
              <div className="pt-4 lg:pt-0">
                <div className="mb-4 inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] text-[#d6ad62]">
                  <span className="h-px w-8 bg-[#d6ad62]" />
                  {hindi ? "दिव्य स्वरूप" : "DIVINE PRESENCE"}
                </div>

                <h2 className="font-[var(--font-playfair)] text-3xl font-semibold leading-tight text-[#f3e4ca] sm:text-4xl lg:text-[42px]">
                  {hindi
                    ? "दस महाविद्याओं में माँ बगलामुखी"
                    : "Maa Baglamukhi among the Dashamahavidyas"}
                </h2>

                <div className="mt-6 space-y-5 text-sm leading-8 text-[#d0bea2] sm:text-base">
                  <p>
                    {hindi
                      ? "माँ बगलामुखी को दस महाविद्याओं में आठवीं महाविद्या के रूप में पूजा जाता है। दस महाविद्याएँ देवी शक्ति के दस दिव्य स्वरूपों का प्रतिनिधित्व करती हैं। प्रत्येक स्वरूप की अपनी धार्मिक मान्यता, उपासना पद्धति और आध्यात्मिक विशेषता है।"
                      : "Maa Baglamukhi is worshipped as the eighth of the ten Mahavidyas. The Dashamahavidyas represent ten divine forms of the Goddess, each with its own religious significance, devotional traditions and spiritual symbolism."}
                  </p>
                  <p>
                    {hindi
                      ? "माँ को पीताम्बरा देवी के नाम से भी जाना जाता है। पीला रंग उनकी उपासना से विशेष रूप से जुड़ा हुआ है। पारंपरिक पूजा में पीले वस्त्र, पुष्प और अन्य पीली सामग्री का उल्लेख मिलता है।"
                      : "She is also known as Pitambara Devi. Yellow has a special association with her worship, and traditional practices often include yellow clothing, flowers and other yellow offerings."}
                  </p>
                  <p>
                    {hindi
                      ? "माँ बगलामुखी की उपासना से जुड़ी परंपराओं में पूजा, मंत्र जाप, हवन और धार्मिक साधना का विशेष स्थान है। इन अनुष्ठानों की विधि संबंधित परंपरा और योग्य पंडित जी के मार्गदर्शन के अनुसार संपन्न की जाती है।"
                      : "Pooja, mantra recitation, havan and spiritual practice have a special place in traditions associated with Maa Baglamukhi. These rituals are performed according to the relevant tradition and the guidance of a qualified priest."}
                  </p>
                </div>

                <div className="mt-7 grid grid-cols-2 gap-3">
                  <div className="premium-card rounded-xl border border-[#d6ad62]/20 bg-[#21170f]/65 p-4">
                    <Crown size={22} className="text-[#d6ad62]" />
                    <p className="mt-2 text-sm font-semibold text-[#f3e4ca]">
                      {hindi ? "आठवीं महाविद्या" : "Eighth Mahavidya"}
                    </p>
                    <p className="mt-1 text-xs text-[#b9a88f]">
                      {hindi ? "दस महाविद्याओं में" : "Among the ten forms"}
                    </p>
                  </div>
                  <div className="premium-card rounded-xl border border-[#d6ad62]/20 bg-[#21170f]/65 p-4">
                    <Sun size={22} className="text-[#d6ad62]" />
                    <p className="mt-2 text-sm font-semibold text-[#f3e4ca]">
                      {hindi ? "पीताम्बरा देवी" : "Pitambara Devi"}
                    </p>
                    <p className="mt-1 text-xs text-[#b9a88f]">
                      {hindi ? "पीले रंग से जुड़ा स्वरूप" : "Associated with yellow"}
                    </p>
                  </div>
                </div>

                <Link
                  href="/pooja-havan"
                  className="group mt-8 inline-flex min-h-12 items-center gap-3 rounded-full bg-[#d6ad62] px-7 py-3.5 text-sm font-bold text-[#17110d] shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#f0d18e]"
                >
                  {hindi ? "पूजा एवं हवन देखें" : "Explore Pooja & Havan"}
                  <ArrowUpRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>
              </div>
            </Reveal>
          </section>

          {/* MAHAVIDYA DETAILS */}
          <section className="relative border-y border-[#d6ad62]/15 bg-[#17110d]/75 backdrop-blur-[3px]">
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-20 lg:py-24">
              <Reveal>
                <SectionHeading
                  eyebrow={hindi ? "माँ का आध्यात्मिक स्वरूप" : "SPIRITUAL IDENTITY"}
                  title={hindi ? "माँ बगलामुखी की विशेषताएँ" : "The Divine Significance of Maa Baglamukhi"}
                  description={hindi
                    ? "माँ के स्वरूप, धार्मिक मान्यताओं और आध्यात्मिक प्रतीकों से जुड़ी विस्तृत जानकारी।"
                    : "Explore the traditional symbolism, religious beliefs and spiritual significance associated with the Goddess."}
                />
              </Reveal>

              <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
                {mahavidyaDetails.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <Reveal key={item.number} delay={index * 140}>
                      <div className="premium-card h-full rounded-2xl border border-[#d6ad62]/20 bg-[#100904]/85 p-7 sm:p-8">
                        <div className="flex items-center justify-between">
                          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#d6ad62]/25 bg-[#d6ad62]/10">
                            <Icon size={26} className="text-[#e6c27d]" />
                          </div>
                          <span className="font-[var(--font-playfair)] text-4xl font-bold text-[#d6ad62]/20">
                            {item.number}
                          </span>
                        </div>

                        <p className="mt-6 text-[10px] font-bold tracking-[0.18em] text-[#d6ad62]">
                          {item.subtitle}
                        </p>
                        <h3 className="mt-2 font-[var(--font-playfair)] text-xl font-semibold text-[#f3e4ca]">
                          {item.title}
                        </h3>
                        <p className="mt-4 text-sm leading-8 text-[#c0ad91]">
                          {item.description}
                        </p>

                        <div className="mt-6 flex items-center gap-2 border-t border-[#d6ad62]/15 pt-5 text-xs font-semibold text-[#e6c27d]">
                          <CircleCheck size={15} />
                          {item.detail}
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>

          {/* SPIRITUAL TRADITIONS */}
          <section className="relative overflow-hidden">
            <div className="pointer-events-none absolute -left-28 top-0 h-72 w-72 rounded-full bg-[#d6ad62]/5 blur-[100px]" />

            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-20 lg:py-24">
              <Reveal>
                <SectionHeading
                  eyebrow={hindi ? "आध्यात्मिक महत्व" : "SPIRITUAL SIGNIFICANCE"}
                  title={hindi ? "माँ की उपासना से जुड़ी परंपराएँ" : "Traditions of Maa's Worship"}
                  description={hindi
                    ? "माँ बगलामुखी की उपासना से जुड़ी धार्मिक मान्यताओं, साधना और पूजा परंपराओं को विस्तार से जानें।"
                    : "Discover the devotional beliefs, spiritual practices and worship traditions associated with Maa Baglamukhi."}
                />
              </Reveal>

              <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
                {features.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <Reveal key={item.number} delay={index * 150}>
                      <div className="premium-card h-full rounded-2xl border border-[#d6ad62]/20 bg-[#100904]/85 p-7 sm:p-8">
                        <div className="flex items-center justify-between">
                          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#d6ad62]/25 bg-[#d6ad62]/10">
                            <Icon size={25} className="text-[#e6c27d]" />
                          </div>
                          <span className="font-[var(--font-playfair)] text-3xl font-semibold text-[#d6ad62]/20">
                            {item.number}
                          </span>
                        </div>

                        <h3 className="mt-7 font-[var(--font-playfair)] text-xl font-semibold text-[#f3e4ca]">
                          {item.title}
                        </h3>
                        <p className="mt-4 text-sm leading-8 text-[#c0ad91]">
                          {item.description}
                        </p>

                        <div className="mt-6 border-t border-[#d6ad62]/15 pt-5">
                          <p className="mb-3 text-[10px] font-bold tracking-widest text-[#d6ad62]">
                            {hindi ? "मुख्य विशेषताएँ" : "KEY HIGHLIGHTS"}
                          </p>
                          <ul className="space-y-2.5">
                            {item.points.map((point) => (
                              <li key={point} className="flex items-start gap-2 text-xs text-[#d0bea2]">
                                <CircleCheck size={15} className="mt-0.5 shrink-0 text-[#d6ad62]" />
                                {point}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>

          {/* YELLOW SIGNIFICANCE */}
          <section className="relative overflow-hidden border-y border-[#d6ad62]/15 bg-gradient-to-br from-[#21170f]/95 via-[#17100a]/90 to-[#100904]/95">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#d6ad62]/10 blur-[100px]" />

            <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-16">
              <Reveal direction="left">
                <div>
                  <div className="mb-4 inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] text-[#d6ad62]">
                    <Sun size={17} />
                    {hindi ? "पीताम्बरा परंपरा" : "PITAMBARA TRADITION"}
                  </div>

                  <h2 className="font-[var(--font-playfair)] text-3xl font-semibold leading-tight text-[#f3e4ca] sm:text-4xl">
                    {hindi ? "माँ बगलामुखी और पीले रंग का महत्व" : "Maa Baglamukhi and the Significance of Yellow"}
                  </h2>

                  <p className="mt-6 text-sm leading-8 text-[#c7b394] sm:text-base">
                    {hindi
                      ? "माँ बगलामुखी की उपासना में पीले रंग का विशेष स्थान माना जाता है। इसी कारण माँ को पीताम्बरा देवी के नाम से भी जाना जाता है। पारंपरिक पूजा में पीले वस्त्र, पुष्प और अन्य पीली सामग्री का उपयोग देखने को मिलता है।"
                      : "Yellow holds a special place in traditional worship of Maa Baglamukhi. This association is reflected in the name Pitambara Devi. Yellow clothing, flowers and other traditional offerings are often used in devotional practices."}
                  </p>
                  <p className="mt-4 text-sm leading-8 text-[#c7b394] sm:text-base">
                    {hindi
                      ? "भारतीय धार्मिक परंपराओं में पीला रंग शुभता, ज्ञान, श्रद्धा और आध्यात्मिक भाव से जुड़ा हुआ माना जाता है। पूजा में इस रंग का उपयोग भक्तों की आस्था और पारंपरिक धार्मिक मान्यताओं को दर्शाता है।"
                      : "In Indian religious traditions, yellow is often associated with auspiciousness, knowledge, faith and spiritual devotion. Its use in worship reflects the faith of devotees and established devotional customs."}
                  </p>

                  <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="premium-card flex items-center gap-3 rounded-xl border border-[#d6ad62]/20 bg-[#100904]/40 p-4">
                      <Flower2 size={22} className="shrink-0 text-[#d6ad62]" />
                      <span className="text-sm text-[#e5d1ae]">
                        {hindi ? "पीले पुष्प" : "Yellow Flowers"}
                      </span>
                    </div>
                    <div className="premium-card flex items-center gap-3 rounded-xl border border-[#d6ad62]/20 bg-[#100904]/40 p-4">
                      <Sun size={22} className="shrink-0 text-[#d6ad62]" />
                      <span className="text-sm text-[#e5d1ae]">
                        {hindi ? "पीले वस्त्र" : "Yellow Clothing"}
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal direction="right" delay={180}>
                <div className="relative mx-auto w-full max-w-md">
                  <div className="absolute -inset-4 rounded-[32px] border border-[#d6ad62]/20" />
                  <div className="premium-card relative rounded-3xl border border-[#d6ad62]/30 bg-gradient-to-br from-[#d6ad62]/20 via-[#21170f] to-[#100904] p-8 text-center shadow-2xl shadow-black/30 sm:p-12">
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[#e6c27d]/40 bg-[#d6ad62]/15">
                      <Sun size={42} className="text-[#edcf91]" />
                    </div>
                    <div className="mt-7 font-[var(--font-playfair)] text-4xl font-semibold text-[#f0d18e]">
                      {hindi ? "पीताम्बरा" : "Pitambara"}
                    </div>
                    <div className="mx-auto mt-5 h-px w-20 bg-gradient-to-r from-transparent via-[#d6ad62] to-transparent" />
                    <p className="mt-5 text-sm leading-7 text-[#d4c09f]">
                      {hindi
                        ? "श्रद्धा, भक्ति और पारंपरिक उपासना का प्रतीक"
                        : "A symbol of faith, devotion and traditional worship"}
                    </p>
                    <div className="mt-7 flex justify-center gap-3 text-[#d6ad62]">
                      <Flower2 size={20} />
                      <Sparkles size={20} />
                      <Flower2 size={20} />
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>

          {/* POOJA AND HAVAN */}
          <section className="relative mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-20 lg:py-24">
            <Reveal>
              <SectionHeading
                eyebrow={hindi ? "धार्मिक अनुष्ठान" : "DEVOTIONAL RITUALS"}
                title={hindi ? "पूजा एवं हवन की परंपराएँ" : "Pooja & Havan Traditions"}
                description={hindi
                  ? "माँ बगलामुखी की उपासना से जुड़े प्रमुख अनुष्ठानों, उनकी सामान्य प्रक्रिया और धार्मिक महत्व को समझें।"
                  : "Understand the key rituals associated with Maa Baglamukhi, their general practices and devotional significance."}
              />
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {rituals.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.number} delay={index * 120}>
                    <div className="premium-card flex h-full flex-col rounded-2xl border border-[#d6ad62]/20 bg-[#17100a]/85 p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#d6ad62]/20 bg-[#d6ad62]/10">
                          <Icon size={24} className="text-[#e6c27d]" />
                        </div>
                        <span className="font-[var(--font-playfair)] text-2xl font-bold text-[#d6ad62]/25">
                          {item.number}
                        </span>
                      </div>

                      <h3 className="mt-6 font-[var(--font-playfair)] text-xl font-semibold text-[#f3e4ca]">
                        {item.title}
                      </h3>
                      <p className="mt-4 flex-1 text-sm leading-8 text-[#b9a88f]">
                        {item.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-[#d6ad62]/20 bg-[#d6ad62]/5 px-3 py-1.5 text-[10px] font-medium text-[#d6c09d]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <Link
                        href="/pooja-havan"
                        className="mt-6 inline-flex items-center gap-2 border-t border-[#d6ad62]/15 pt-5 text-xs font-bold text-[#e6c27d] transition hover:gap-3"
                      >
                        {hindi ? "विस्तार से जानें" : "Explore Details"}
                        <ArrowRight size={15} />
                      </Link>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={200}>
              <div className="mt-8 rounded-2xl border border-[#d6ad62]/20 bg-[#21170f]/55 p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <Lightbulb size={22} className="mt-1 shrink-0 text-[#d6ad62]" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#f0d18e]">
                      {hindi ? "महत्वपूर्ण जानकारी" : "Important Note"}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-[#c0ad91]">
                      {hindi
                        ? "पूजा और हवन की वास्तविक विधि, मंत्र, सामग्री और अवधि अलग-अलग धार्मिक परंपराओं के अनुसार बदल सकती है। किसी भी विशेष अनुष्ठान से पहले योग्य पंडित जी से परामर्श करें।"
                        : "The actual procedure, mantras, materials and duration of pooja and havan may vary across religious traditions. Consult a qualified priest before undertaking a specific ritual."}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </section>

          {/* DEVOTIONAL VALUES */}
          <section className="relative border-y border-[#d6ad62]/15 bg-[#17110d]/75 backdrop-blur-[3px]">
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-20 lg:py-24">
              <Reveal>
                <SectionHeading
                  eyebrow={hindi ? "भक्ति का भाव" : "THE SPIRIT OF DEVOTION"}
                  title={hindi ? "श्रद्धा और साधना का मार्ग" : "A Path of Faith and Devotion"}
                  description={hindi
                    ? "धार्मिक उपासना में श्रद्धा, अनुशासन, विनम्रता और सकारात्मक भाव का विशेष महत्व है।"
                    : "Faith, discipline, humility and a positive devotional outlook are important parts of spiritual practice."}
                />
              </Reveal>

              <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
                {values.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <Reveal key={item.title} delay={index * 150}>
                      <div className="premium-card h-full rounded-2xl border border-[#d6ad62]/20 bg-[#100904]/80 p-7 text-center sm:p-8">
                        <span className="text-xs font-bold tracking-[0.2em] text-[#d6ad62]/50">
                          VALUE 0{index + 1}
                        </span>
                        <div className="mx-auto mt-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#d6ad62]/25 bg-[#d6ad62]/10">
                          <Icon size={27} className="text-[#e6c27d]" />
                        </div>
                        <h3 className="mt-5 font-[var(--font-playfair)] text-xl font-semibold text-[#f3e4ca]">
                          {item.title}
                        </h3>
                        <p className="mt-4 text-sm leading-8 text-[#b9a88f]">
                          {item.description}
                        </p>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>

          {/* PREPARATION GUIDE */}
          <section className="relative overflow-hidden">
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-20 lg:py-24">
              <Reveal>
                <SectionHeading
                  eyebrow={hindi ? "भक्तों के लिए मार्गदर्शन" : "GUIDANCE FOR DEVOTEES"}
                  title={hindi ? "पूजा से पहले इन बातों का ध्यान रखें" : "Things to Consider Before Worship"}
                  description={hindi
                    ? "पूजा या हवन की योजना बनाते समय कुछ सामान्य बातों की जानकारी पहले से रखना उपयोगी होता है।"
                    : "A few simple considerations can help you understand and prepare for a traditional pooja or havan."}
                />
              </Reveal>

              <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {preparationSteps.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <Reveal key={item.title} delay={index * 120}>
                      <div className="premium-card h-full rounded-2xl border border-[#d6ad62]/20 bg-[#17100a]/80 p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#d6ad62]/10">
                            <Icon size={23} className="text-[#e6c27d]" />
                          </div>
                          <span className="text-2xl font-bold text-[#d6ad62]/25">
                            0{index + 1}
                          </span>
                        </div>
                        <h3 className="mt-6 font-[var(--font-playfair)] text-lg font-semibold text-[#f3e4ca]">
                          {item.title}
                        </h3>
                        <p className="mt-3 text-sm leading-7 text-[#b9a88f]">
                          {item.description}
                        </p>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>

          {/* QUOTE */}
          <section className="relative mx-auto max-w-5xl px-4 py-16 text-center sm:px-8 sm:py-20">
            <Reveal direction="zoom">
              <div className="absolute left-1/2 top-1/2 -z-10 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d6ad62]/5 blur-[90px]" />

              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#d6ad62]/30 bg-[#d6ad62]/10">
                <Quote size={27} className="text-[#d6ad62]" />
              </div>

              <div className="mt-7 flex justify-center gap-2 text-[#d6ad62]">
                <Star size={14} fill="currentColor" />
                <Star size={14} fill="currentColor" />
                <Star size={14} fill="currentColor" />
              </div>

              <p className="mx-auto mt-5 max-w-3xl font-[var(--font-playfair)] text-2xl leading-relaxed text-[#e8d4b1] drop-shadow sm:text-3xl lg:text-4xl">
                {hindi
                  ? "श्रद्धा और भक्ति से किया गया प्रत्येक सच्चा प्रयास आध्यात्मिक जीवन को अर्थ और दिशा प्रदान करता है।"
                  : "Every sincere act of faith and devotion brings meaning and direction to one's spiritual journey."}
              </p>

              <div className="mx-auto mt-7 h-px w-20 bg-gradient-to-r from-transparent via-[#d6ad62] to-transparent" />
              <p className="mt-5 text-xs font-semibold tracking-[0.2em] text-[#b39a70]">
                {hindi ? "श्रद्धा • भक्ति • साधना" : "FAITH • DEVOTION • SPIRITUALITY"}
              </p>
            </Reveal>
          </section>

          {/* FAQ */}
          <section className="relative border-y border-[#d6ad62]/15 bg-[#17110d]/80 backdrop-blur-[3px]">
            <div className="mx-auto max-w-4xl px-4 py-16 sm:px-8 sm:py-20 lg:py-24">
              <Reveal>
                <SectionHeading
                  eyebrow={hindi ? "आपके सवाल" : "HELP & INFORMATION"}
                  title={hindi ? "अक्सर पूछे जाने वाले सवाल" : "Frequently Asked Questions"}
                  description={hindi
                    ? "माँ बगलामुखी, उनकी उपासना, पूजा और हवन से जुड़े सामान्य सवालों के विस्तृत जवाब।"
                    : "Find helpful answers to common questions about Maa Baglamukhi, her worship, pooja and havan."}
                />
              </Reveal>

              <div className="mt-10 space-y-4">
                {faqItems.map((item, index) => {
                  const isOpen = openFaq === index;

                  return (
                    <Reveal key={item.question} delay={index * 70}>
                      <div
                        className={`overflow-hidden rounded-xl border transition-all duration-300 ${
                          isOpen
                            ? "border-[#d6ad62]/50 bg-[#21170f]/95 shadow-lg shadow-black/10"
                            : "border-[#d6ad62]/20 bg-[#100904]/75 hover:border-[#d6ad62]/40"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? null : index)}
                          aria-expanded={isOpen}
                          aria-controls={`about-faq-${index}`}
                          className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                        >
                          <span className="flex items-start gap-3 font-medium text-[#f3e4ca]">
                            <span className="mt-0.5 text-sm font-bold text-[#d6ad62]">
                              0{index + 1}
                            </span>
                            <span className="text-sm leading-6 sm:text-base">
                              {item.question}
                            </span>
                          </span>

                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#d6ad62]/30 bg-[#d6ad62]/10 text-[#e6c27d]">
                            {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                          </span>
                        </button>

                        {isOpen && (
                          <div
                            id={`about-faq-${index}`}
                            className="border-t border-[#d6ad62]/15 px-5 pb-5 pt-4 sm:px-6"
                          >
                            <p className="pl-8 text-sm leading-8 text-[#c0ad91]">
                              {item.answer}
                            </p>
                          </div>
                        )}
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>

          {/* FINAL CTA */}
          <section className="relative overflow-hidden border-t border-[#d6ad62]/15 bg-gradient-to-br from-[#21170f]/95 via-[#17100a]/90 to-[#100904]/95">
            <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-[#d6ad62]/10 blur-[100px]" />
            <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-[#d6ad62]/10 blur-[100px]" />

            <div className="relative mx-auto max-w-5xl px-4 py-16 text-center sm:px-8 sm:py-20 lg:py-24">
              <Reveal direction="zoom">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#d6ad62]/30 bg-[#d6ad62]/10 shadow-lg shadow-[#d6ad62]/5">
                  <Flower2 size={31} className="text-[#d6ad62]" />
                </div>

                <h2 className="mx-auto mt-7 max-w-3xl font-[var(--font-playfair)] text-3xl font-semibold leading-tight text-[#f3e4ca] sm:text-4xl lg:text-5xl">
                  {hindi
                    ? "पूजा एवं हवन की जानकारी प्राप्त करें"
                    : "Explore Pooja & Havan Services"}
                </h2>

                <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[#c0ad91] sm:text-base">
                  {hindi
                    ? "माँ बगलामुखी की उपासना से जुड़े विभिन्न धार्मिक अनुष्ठानों, पूजा विधियों और हवन की जानकारी प्राप्त करने के लिए आगे बढ़ें।"
                    : "Continue to discover information about devotional rituals, traditional worship practices and havan associated with Maa Baglamukhi."}
                </p>

                <Link
                  href="/pooja-havan"
                  className="group mt-9 inline-flex min-h-12 items-center gap-3 rounded-full bg-gradient-to-r from-[#d6ad62] to-[#edcf91] px-8 py-4 text-sm font-bold text-[#17110d] shadow-xl shadow-[#d6ad62]/10 transition duration-300 hover:-translate-y-1 hover:shadow-[#d6ad62]/25"
                >
                  {t.learnMore}
                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>

                <div className="mt-8 flex items-center justify-center gap-2 text-[10px] font-semibold tracking-[0.2em] text-[#b39a70]">
                  <ChevronRight size={13} />
                  {hindi ? "श्रद्धा • भक्ति • साधना" : "FAITH • DEVOTION • SPIRITUALITY"}
                  <ChevronRight size={13} />
                </div>
              </Reveal>
            </div>
          </section>
        </main>

        <Footer />
        <WhatsAppButton />
      </div>
    </div>
  );
}
