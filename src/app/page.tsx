"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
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
  ChevronDown,
  ChevronRight,
  CircleCheck,
  Landmark,
  Quote,
  Sun,
  MessageCircle,
  CircleHelp,
  ScrollText,
  Star,
  Play,
  Clock,
  MapPin,
  Phone,
  Crown,
} from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SectionHeading from "@/components/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";

/* ---------------------------------------------
   Reveal Animation
--------------------------------------------- */

function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* ---------------------------------------------
   Reusable Card
--------------------------------------------- */

function InfoCard({
  icon: Icon,
  title,
  description,
  number,
}: {
  icon: typeof Flower2;
  title: string;
  description: string;
  number?: string;
}) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-[#d6ad62]/25 bg-[#24170e]/75 p-6 shadow-lg shadow-black/10 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-[#e5bf73]/60 hover:bg-[#2c1c10]/85">
      {number && (
        <span className="absolute right-5 top-4 text-4xl font-bold text-[#d6ad62]/15">
          {number}
        </span>
      )}

      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-[#d6ad62]/30 bg-[#d6ad62]/10 text-[#f2cf8b] transition group-hover:bg-[#d6ad62]/20">
        <Icon size={23} />
      </div>

      <h3 className="mb-3 text-lg font-semibold text-[#ffe6b7]">{title}</h3>

      <p className="text-sm leading-7 text-[#f3dfc2]/85">{description}</p>
    </div>
  );
}

/* ---------------------------------------------
   Main Page
--------------------------------------------- */

export default function Home() {
  const { lang } = useLanguage();
  const isHindi = lang === "hi";

  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const heroVideoRef = useRef<HTMLVideoElement>(null);

  /* Hero video autoplay handling */
  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;

    video.muted = true;

    const playVideo = () => {
      video.play().catch((error) => {
        console.warn("Hero background video autoplay was blocked:", error);
      });
    };

    if (video.readyState >= 2) {
      playVideo();
    } else {
      video.addEventListener("canplay", playVideo, { once: true });
    }

    return () => {
      video.removeEventListener("canplay", playVideo);
    };
  }, []);

  const text = {
    announcement: isHindi
      ? "माँ बगलामुखी पीताम्बरा पीठ में आपका स्वागत है"
      : "Welcome to Maa Baglamukhi Peetambara Peeth",

    heroTitle: isHindi
      ? "माँ बगलामुखी की दिव्य कृपा से जीवन में पाएं शक्ति और शांति"
      : "Experience Divine Power and Peace with Maa Baglamukhi",

    heroDescription: isHindi
      ? "माँ बगलामुखी की आराधना, पूजा, हवन और विशेष धार्मिक अनुष्ठानों के माध्यम से आध्यात्मिक ऊर्जा, आत्मविश्वास और सकारात्मकता का अनुभव करें।"
      : "Experience spiritual energy, confidence and positivity through Maa Baglamukhi worship, pooja, havan and special religious rituals.",

    explore: isHindi ? "पूजा सेवाएं देखें" : "Explore Pooja Services",
    booking: isHindi ? "पूजा बुक करें" : "Book Your Pooja",

    aboutLabel: isHindi ? "हमारे बारे में" : "About Us",
    aboutTitle: isHindi
      ? "माँ बगलामुखी की आराधना का पावन आध्यात्मिक केंद्र"
      : "A Sacred Spiritual Destination of Maa Baglamukhi",

    aboutDescription: isHindi
      ? "माँ बगलामुखी दस महाविद्याओं में आठवीं महाविद्या हैं। इन्हें पीताम्बरा देवी के नाम से भी जाना जाता है। माँ की उपासना भक्तों को साहस, आत्मबल, सकारात्मकता और आध्यात्मिक शांति प्रदान करने वाली मानी जाती है।"
      : "Maa Baglamukhi is the eighth Mahavidya among the ten Mahavidyas and is also known as Peetambara Devi. Devotees worship the Goddess for courage, inner strength, positivity and spiritual peace.",

    aboutButton: isHindi ? "हमारे बारे में जानें" : "Know More About Us",

    significanceLabel: isHindi
      ? "आध्यात्मिक महत्व"
      : "Spiritual Significance",

    significanceTitle: isHindi
      ? "माँ बगलामुखी की उपासना का महत्व"
      : "The Spiritual Significance of Maa Baglamukhi",

    significanceDescription: isHindi
      ? "माँ बगलामुखी को स्तंभन शक्ति की अधिष्ठात्री देवी माना जाता है। उनकी उपासना आत्मविश्वास, विवेक, धैर्य और आंतरिक शक्ति के प्रतीक के रूप में की जाती है।"
      : "Maa Baglamukhi is revered as the Goddess associated with divine stambhan shakti. Her worship represents confidence, wisdom, patience and inner strength.",

    featuresLabel: isHindi ? "विशेषताएं" : "Our Specialities",
    featuresTitle: isHindi
      ? "हमारी आध्यात्मिक सेवाओं की विशेषताएं"
      : "What Makes Our Spiritual Services Special",

    mahavidyaLabel: isHindi ? "दस महाविद्याएं" : "Dasha Mahavidya",
    mahavidyaTitle: isHindi
      ? "दस महाविद्याओं का दिव्य स्वरूप"
      : "The Divine Forms of Dasha Mahavidya",

    mahavidyaDescription: isHindi
      ? "दस महाविद्याएं आदिशक्ति के दस दिव्य स्वरूप हैं। प्रत्येक स्वरूप का अपना विशिष्ट आध्यात्मिक महत्व है।"
      : "The Dasha Mahavidyas represent ten divine forms of Adi Shakti, each carrying its own spiritual significance.",

    poojaLabel: isHindi ? "पूजा एवं अनुष्ठान" : "Pooja & Rituals",
    poojaTitle: isHindi
      ? "विशेष पूजा और हवन सेवाएं"
      : "Special Pooja and Havan Services",

    poojaDescription: isHindi
      ? "विभिन्न धार्मिक अवसरों और आध्यात्मिक आवश्यकताओं के अनुसार पूजा, हवन और वैदिक अनुष्ठानों की जानकारी प्राप्त करें।"
      : "Explore pooja, havan and Vedic rituals performed according to religious occasions and spiritual requirements.",

    viewAll: isHindi ? "सभी पूजा देखें" : "View All Poojas",

    processLabel: isHindi ? "बुकिंग प्रक्रिया" : "Booking Process",
    processTitle: isHindi
      ? "पूजा बुक करना अब आसान"
      : "Booking Your Pooja Is Simple",

    processDescription: isHindi
      ? "अपनी पसंद की पूजा चुनें और हमारी टीम से संपर्क करके आवश्यक जानकारी प्राप्त करें।"
      : "Choose your preferred pooja and connect with our team to get all the necessary details.",

    helpfulLabel: isHindi ? "उपयोगी जानकारी" : "Helpful Information",
    helpfulTitle: isHindi
      ? "पूजा से पहले जानें कुछ महत्वपूर्ण बातें"
      : "Important Things to Know Before Pooja",

    faqLabel: isHindi ? "सामान्य प्रश्न" : "Frequently Asked Questions",
    faqTitle: isHindi
      ? "आपके मन में उठने वाले प्रश्न"
      : "Questions You May Have",

    quote: isHindi
      ? "श्रद्धा, विश्वास और भक्ति से किया गया हर प्रयास जीवन में सकारात्मकता का प्रकाश लाता है।"
      : "Every effort made with faith, trust and devotion brings the light of positivity into life.",

    ctaTitle: isHindi
      ? "माँ बगलामुखी का आशीर्वाद प्राप्त करें"
      : "Seek the Blessings of Maa Baglamukhi",

    ctaDescription: isHindi
      ? "विशेष पूजा, हवन और धार्मिक अनुष्ठानों की जानकारी और बुकिंग के लिए आज ही संपर्क करें।"
      : "Contact us today for information and booking of special pooja, havan and religious rituals.",

    contact: isHindi ? "संपर्क करें" : "Contact Us",
  };

  /* ---------------------------------------------
     Features
  --------------------------------------------- */

  const features = [
    {
      icon: ShieldCheck,
      title: isHindi ? "विधि-विधान से पूजा" : "Traditional Rituals",
      description: isHindi
        ? "धार्मिक परंपराओं और पूजा विधियों के अनुसार अनुष्ठानों का आयोजन।"
        : "Rituals organized according to traditional religious practices.",
    },
    {
      icon: HandHeart,
      title: isHindi ? "श्रद्धा और समर्पण" : "Faith & Devotion",
      description: isHindi
        ? "प्रत्येक धार्मिक सेवा में श्रद्धा, सम्मान और समर्पण को प्राथमिकता।"
        : "Faith, respect and devotion are at the heart of every service.",
    },
    {
      icon: BookOpen,
      title: isHindi ? "वैदिक परंपरा" : "Vedic Traditions",
      description: isHindi
        ? "प्राचीन वैदिक परंपराओं और धार्मिक मान्यताओं का सम्मान।"
        : "Respect for ancient Vedic traditions and religious beliefs.",
    },
    {
      icon: Heart,
      title: isHindi ? "भक्तों की सुविधा" : "Devotee Support",
      description: isHindi
        ? "पूजा से संबंधित जानकारी और बुकिंग में सहयोग।"
        : "Support with pooja-related information and booking.",
    },
  ];

  /* ---------------------------------------------
     Mahavidya
  --------------------------------------------- */

  const mahavidyas = [
    {
      name: isHindi ? "माँ काली" : "Maa Kali",
      description: isHindi
        ? "शक्ति, परिवर्तन और काल की अधिष्ठात्री।"
        : "Goddess of power, transformation and time.",
      image: "/images/kali.jpg",
    },
    {
      name: isHindi ? "माँ तारा" : "Maa Tara",
      description: isHindi
        ? "करुणा, ज्ञान और संरक्षण का दिव्य स्वरूप।"
        : "Divine form of compassion, wisdom and protection.",
      image: "/images/tara.jpg",
    },
    {
      name: isHindi ? "माँ त्रिपुर सुंदरी" : "Maa Tripura Sundari",
      description: isHindi
        ? "सौंदर्य, चेतना और दिव्य ऊर्जा का स्वरूप।"
        : "Goddess of beauty, consciousness and divine energy.",
      image: "/images/tripura-sundari.jpg",
    },
    {
      name: isHindi ? "माँ भुवनेश्वरी" : "Maa Bhuvaneshwari",
      description: isHindi
        ? "समस्त ब्रह्मांड की अधिष्ठात्री देवी।"
        : "Goddess of the entire universe.",
      image: "/images/bhuvaneshwari.jpg",
    },
    {
      name: isHindi ? "माँ छिन्नमस्ता" : "Maa Chhinnamasta",
      description: isHindi
        ? "त्याग और आत्मबोध का प्रतीक।"
        : "Symbol of sacrifice and self-realization.",
      image: "/images/chhinnamasta.jpg",
    },
    {
      name: isHindi ? "माँ त्रिपुर भैरवी" : "Maa Tripur Bhairavi",
      description: isHindi
        ? "तपस्या, शक्ति और साधना का स्वरूप।"
        : "Divine form of discipline, power and devotion.",
      image: "/images/bhairavi.jpg",
    },
    {
      name: isHindi ? "माँ धूमावती" : "Maa Dhumavati",
      description: isHindi
        ? "वैराग्य और जीवन के गूढ़ सत्य का स्वरूप।"
        : "Goddess representing detachment and deeper truths.",
      image: "/images/dhumavati.jpg",
    },
    {
      name: isHindi ? "माँ बगलामुखी" : "Maa Baglamukhi",
      description: isHindi
        ? "दस महाविद्याओं में आठवीं महाविद्या।"
        : "The eighth Mahavidya among the ten divine forms.",
      image: "/images/baglamukhi.jpg",
    },
    {
      name: isHindi ? "माँ मातंगी" : "Maa Matangi",
      description: isHindi
        ? "ज्ञान, कला और वाणी की अधिष्ठात्री।"
        : "Goddess of knowledge, arts and speech.",
      image: "/images/matangi.jpg",
    },
    {
      name: isHindi ? "माँ कमला" : "Maa Kamala",
      description: isHindi
        ? "समृद्धि और ऐश्वर्य का दिव्य स्वरूप।"
        : "Divine form of prosperity and abundance.",
      image: "/images/kamala.jpg",
    },
  ];

  /* ---------------------------------------------
     Pooja Services
  --------------------------------------------- */

  const poojas = [
    {
      icon: Flame,
      title: isHindi ? "बगलामुखी हवन" : "Baglamukhi Havan",
      description: isHindi
        ? "माँ बगलामुखी की आराधना के साथ विशेष हवन अनुष्ठान।"
        : "A special havan ritual dedicated to Maa Baglamukhi.",
      href: "/pooja/baglamukhi-havan",
    },
    {
      icon: Flower2,
      title: isHindi ? "बगलामुखी पूजा" : "Baglamukhi Pooja",
      description: isHindi
        ? "माँ पीताम्बरा की पारंपरिक पूजा और आराधना।"
        : "Traditional worship and prayers dedicated to Peetambara Devi.",
      href: "/pooja/baglamukhi-pooja",
    },
    {
      icon: Sun,
      title: isHindi ? "नवग्रह शांति पूजा" : "Navgraha Shanti Pooja",
      description: isHindi
        ? "नवग्रहों की शांति के लिए धार्मिक अनुष्ठान।"
        : "Traditional rituals for Navgraha Shanti.",
      href: "/pooja/navgraha-shanti",
    },
    {
      icon: Sparkles,
      title: isHindi ? "विशेष अनुष्ठान" : "Special Anushthan",
      description: isHindi
        ? "विशेष धार्मिक अवसरों के अनुसार अनुष्ठान।"
        : "Special religious rituals for different occasions.",
      href: "/pooja/special-anushthan",
    },
    {
      icon: BookOpen,
      title: isHindi ? "दुर्गा सप्तशती पाठ" : "Durga Saptashati Path",
      description: isHindi
        ? "माँ दुर्गा की आराधना के लिए पवित्र पाठ।"
        : "Sacred recitation dedicated to Maa Durga.",
      href: "/pooja/durga-saptashati",
    },
    {
      icon: Crown,
      title: isHindi ? "महाविद्या साधना पूजा" : "Mahavidya Pooja",
      description: isHindi
        ? "दस महाविद्याओं के स्वरूपों की आराधना।"
        : "Worship dedicated to the divine forms of Mahavidya.",
      href: "/pooja/mahavidya-pooja",
    },
  ];

  /* ---------------------------------------------
     Booking Process
  --------------------------------------------- */

  const steps = [
    {
      number: "01",
      icon: ScrollText,
      title: isHindi ? "पूजा चुनें" : "Choose Pooja",
      description: isHindi
        ? "अपनी आवश्यकता के अनुसार पूजा या हवन चुनें।"
        : "Select a pooja or havan according to your requirements.",
    },
    {
      number: "02",
      icon: MessageCircle,
      title: isHindi ? "संपर्क करें" : "Contact Us",
      description: isHindi
        ? "पूजा की जानकारी और उपलब्धता के लिए संपर्क करें।"
        : "Contact us for pooja details and availability.",
    },
    {
      number: "03",
      icon: CalendarDays,
      title: isHindi ? "तिथि तय करें" : "Schedule Date",
      description: isHindi
        ? "अपनी सुविधानुसार पूजा की तिथि निर्धारित करें।"
        : "Choose a suitable date for your pooja.",
    },
    {
      number: "04",
      icon: CircleCheck,
      title: isHindi ? "पूजा संपन्न करें" : "Complete Booking",
      description: isHindi
        ? "आवश्यक जानकारी प्राप्त करके बुकिंग पूरी करें।"
        : "Get the necessary details and complete your booking.",
    },
  ];

  /* ---------------------------------------------
     Helpful Information
  --------------------------------------------- */

  const helpfulItems = [
    {
      icon: CalendarDays,
      title: isHindi ? "शुभ तिथि" : "Auspicious Date",
      description: isHindi
        ? "पूजा और हवन की तिथि धार्मिक पंचांग और उपलब्धता के अनुसार तय करें।"
        : "Select pooja and havan dates according to the religious calendar and availability.",
    },
    {
      icon: Clock,
      title: isHindi ? "समय और अवधि" : "Time & Duration",
      description: isHindi
        ? "प्रत्येक अनुष्ठान की अवधि और समय पूजा के प्रकार के अनुसार अलग हो सकता है।"
        : "The timing and duration may vary depending on the type of ritual.",
    },
    {
      icon: MapPin,
      title: isHindi ? "स्थान की जानकारी" : "Location Details",
      description: isHindi
        ? "पूजा के स्थान और आयोजन से संबंधित जानकारी पहले प्राप्त करें।"
        : "Get details about the pooja location and arrangements in advance.",
    },
    {
      icon: Phone,
      title: isHindi ? "पूर्व संपर्क" : "Prior Communication",
      description: isHindi
        ? "पूजा की सामग्री, विधि और अन्य आवश्यकताओं के बारे में पहले चर्चा करें।"
        : "Discuss pooja materials, rituals and other requirements beforehand.",
    },
  ];

  /* ---------------------------------------------
     FAQs
  --------------------------------------------- */

  const faqs = [
    {
      question: isHindi
        ? "माँ बगलामुखी कौन हैं?"
        : "Who is Maa Baglamukhi?",
      answer: isHindi
        ? "माँ बगलामुखी दस महाविद्याओं में आठवीं महाविद्या हैं। उन्हें पीताम्बरा देवी भी कहा जाता है। भक्त उनकी आराधना साहस, आत्मबल, विवेक और आध्यात्मिक शक्ति के लिए करते हैं।"
        : "Maa Baglamukhi is the eighth among the ten Mahavidyas and is also known as Peetambara Devi. Devotees worship her for courage, inner strength, wisdom and spiritual power.",
    },
    {
      question: isHindi
        ? "बगलामुखी पूजा और हवन कैसे बुक करें?"
        : "How can I book Baglamukhi Pooja or Havan?",
      answer: isHindi
        ? "आप वेबसाइट के पूजा बुकिंग पेज पर जाकर अपनी पसंद की पूजा चुन सकते हैं। इसके बाद उपलब्ध संपर्क माध्यम से हमारी टीम से जानकारी प्राप्त कर सकते हैं।"
        : "You can visit the pooja booking page, select your preferred ritual and contact our team through the available contact options.",
    },
    {
      question: isHindi
        ? "क्या पूजा ऑनलाइन और ऑफलाइन दोनों तरह से उपलब्ध है?"
        : "Are online and offline pooja options available?",
      answer: isHindi
        ? "पूजा की उपलब्धता और आयोजन के तरीके के लिए कृपया पहले संपर्क करें। हमारी टीम आपको उपलब्ध विकल्पों की जानकारी देगी।"
        : "Please contact us to confirm the available arrangements and options for conducting the pooja.",
    },
    {
      question: isHindi
        ? "पूजा के लिए कौन-कौन सी सामग्री चाहिए?"
        : "What materials are required for the pooja?",
      answer: isHindi
        ? "पूजा की सामग्री अनुष्ठान के प्रकार के अनुसार अलग-अलग हो सकती है। बुकिंग के समय आपको आवश्यक सामग्री की जानकारी दी जाएगी।"
        : "The required materials vary depending on the ritual. You will receive the relevant details during the booking process.",
    },
    {
      question: isHindi
        ? "पूजा की कीमत कैसे पता करें?"
        : "How can I know the pooja price?",
      answer: isHindi
        ? "पूजा की लागत अनुष्ठान, अवधि, सामग्री और आयोजन की आवश्यकताओं पर निर्भर करती है। सही जानकारी के लिए संपर्क करें।"
        : "The cost depends on the ritual, duration, materials and arrangements. Please contact us for accurate details.",
    },
  ];

  return (
    <div className="relative isolate min-h-screen overflow-x-hidden bg-[#100904] text-[#fff0d9]">
      {/* ---------------------------------------------
          GLOBAL MATAJI IMAGE BACKGROUND
          Video is NOT used here.
      --------------------------------------------- */}

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/images/baglamukhi.jpg')",
            backgroundAttachment: "fixed",
          }}
        />

        {/* Light overlay for better visibility */}
        <div className="absolute inset-0 bg-[#100904]/50" />

        <div className="absolute inset-0 bg-gradient-to-b from-[#100904]/25 via-[#100904]/35 to-[#100904]/65" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(214,173,98,0.12)_0%,rgba(16,9,4,0.15)_65%,rgba(16,9,4,0.35)_100%)]" />
      </div>

      <div className="relative z-10">
        <Header />

        <main>
          {/* ---------------------------------------------
              HERO SECTION - VIDEO BACKGROUND ONLY HERE
          --------------------------------------------- */}

         
{/* ---------------------------------------------
    HERO SECTION - FULL WIDTH VIDEO BACKGROUND
--------------------------------------------- */}

<section className="relative isolate flex min-h-[600px] items-center overflow-hidden border-b border-[#d6ad62]/25 bg-[#100904] sm:min-h-[660px] lg:min-h-[720px]">

  {/* Video Background */}
  <div className="absolute inset-0 z-0 h-full w-full overflow-hidden bg-[#100904]">

    <video
      ref={heroVideoRef}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster="/images/baglamukhi.jpg"
      disablePictureInPicture
      controls={false}
      aria-hidden="true"
      className="absolute left-0 top-0 h-full w-full object-cover object-center"
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition: "center center",
      }}
    >
      <source
        src="/videos/maa-baglamukhi-bg.mp4"
        type="video/mp4"
      />
    </video>

  </div>

  {/* Video Overlay */}
  <div className="pointer-events-none absolute inset-0 z-10 bg-[#100904]/25" />

  <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#100904]/65 via-[#100904]/25 to-transparent" />

  <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#100904]/60 via-transparent to-[#100904]/10" />

  {/* Hero Content */}
  <div className="relative z-20 mx-auto flex min-h-[600px] w-full max-w-7xl items-center px-5 py-20 sm:min-h-[660px] sm:px-8 lg:min-h-[720px] lg:px-10">

    <Reveal>
      <div className="mx-auto max-w-4xl text-center lg:mx-0 lg:text-left">

        {/* Announcement */}
        <div className="mb-7 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[#f2cf8b]/40 bg-[#24170e]/55 px-5 py-3 text-sm font-medium text-[#ffe2ad] shadow-lg backdrop-blur-md">
          <Sparkles size={16} className="text-[#f5d28e]" />

          {text.announcement}

          <Sparkles size={16} className="text-[#f5d28e]" />
        </div>

        {/* Heading */}
        <h1 className="mb-7 text-4xl font-bold leading-[1.2] text-white drop-shadow-[0_3px_15px_rgba(0,0,0,0.75)] sm:text-5xl lg:text-6xl xl:text-7xl">
          {text.heroTitle}
        </h1>

        {/* Description */}
        <p className="mx-auto mb-9 max-w-3xl text-base leading-8 text-[#fff4e5] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] sm:text-lg lg:mx-0 lg:text-xl">
          {text.heroDescription}
        </p>

        {/* Buttons */}
        <div className="flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">

          <Link
            href="/pooja"
            className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#f3d18e] to-[#d6ad62] px-8 py-4 font-bold text-[#281707] shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-[#d6ad62]/30"
          >
            <Flower2 size={19} />

            {text.explore}

            <ArrowRight
              size={18}
              className="transition group-hover:translate-x-1"
            />
          </Link>

          <Link
            href="/pooja/booking"
            className="group inline-flex items-center justify-center gap-3 rounded-full border border-[#f2cf8b]/65 bg-[#24170e]/55 px-8 py-4 font-semibold text-white backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-[#24170e]/75"
          >
            <CalendarDays size={19} />

            {text.booking}

            <ArrowUpRight
              size={18}
              className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>

        </div>

        {/* Highlights */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-4 text-sm text-[#fff0d9] lg:justify-start">

          <span className="flex items-center gap-2">
            <CircleCheck size={17} className="text-[#f3d18e]" />
            {isHindi ? "पारंपरिक पूजा विधि" : "Traditional Rituals"}
          </span>

          <span className="flex items-center gap-2">
            <CircleCheck size={17} className="text-[#f3d18e]" />
            {isHindi ? "श्रद्धा और भक्ति" : "Faith & Devotion"}
          </span>

          <span className="flex items-center gap-2">
            <CircleCheck size={17} className="text-[#f3d18e]" />
            {isHindi ? "आध्यात्मिक मार्गदर्शन" : "Spiritual Guidance"}
          </span>

        </div>

      </div>
    </Reveal>

  </div>

  {/* Scroll Indicator */}
  <div className="pointer-events-none absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs tracking-[0.25em] text-[#ffe6b7]/80 sm:flex">
    <span>{isHindi ? "आगे देखें" : "SCROLL TO EXPLORE"}</span>
    <ChevronDown className="animate-bounce" size={20} />
  </div>

</section>


          {/* ---------------------------------------------
              ABOUT SECTION
          --------------------------------------------- */}

          <section className="relative py-20 sm:py-24">
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
              <Reveal>
                <div className="grid items-center gap-12 lg:grid-cols-2">
                  <div className="relative overflow-hidden rounded-3xl border border-[#d6ad62]/35 bg-[#24170e]/60 p-3 shadow-2xl backdrop-blur-md">
                    <div className="relative min-h-[350px] overflow-hidden rounded-2xl sm:min-h-[470px]">
                      <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{
                          backgroundImage: "url('/images/baglamukhi.jpg')",
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#100904]/75 via-transparent to-transparent" />

                      <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-[#f2cf8b]/30 bg-[#24170e]/65 p-5 backdrop-blur-md">
                        <div className="flex items-center gap-3">
                          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#d6ad62]/15 text-[#f5d28e]">
                            <Flower2 size={25} />
                          </div>

                          <div>
                            <p className="font-semibold text-[#ffe6b7]">
                              {isHindi
                                ? "जय माँ बगलामुखी"
                                : "Jai Maa Baglamukhi"}
                            </p>
                            <p className="mt-1 text-xs text-[#f3dfc2]/80">
                              {isHindi
                                ? "माँ पीताम्बरा की कृपा"
                                : "Blessings of Maa Peetambara"}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <SectionHeading
                      eyebrow={text.aboutLabel}
                      title={text.aboutTitle}
                      description={text.aboutDescription}
                    />

                    <p className="mt-6 text-sm leading-8 text-[#f3dfc2]/90 sm:text-base">
                      {isHindi
                        ? "माँ बगलामुखी की उपासना भारतीय सनातन परंपरा में विशेष स्थान रखती है। भक्त माँ के चरणों में श्रद्धा अर्पित कर जीवन में विवेक, धैर्य और आत्मविश्वास की कामना करते हैं।"
                        : "Worship of Maa Baglamukhi holds a special place in the Sanatan tradition. Devotees offer their prayers with faith and seek wisdom, patience and confidence."}
                    </p>

                    <Link
                      href="/about"
                      className="mt-8 inline-flex items-center gap-3 rounded-full border border-[#d6ad62]/50 bg-[#24170e]/65 px-6 py-3 font-semibold text-[#ffe2ad] backdrop-blur-md transition hover:bg-[#d6ad62]/20"
                    >
                      {text.aboutButton}
                      <ArrowRight size={18} />
                    </Link>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>

          {/* ---------------------------------------------
              SPIRITUAL SIGNIFICANCE
          --------------------------------------------- */}

          <section className="relative py-20">
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
              <Reveal>
                <div className="rounded-3xl border border-[#d6ad62]/25 bg-[#24170e]/70 px-6 py-12 shadow-xl backdrop-blur-md sm:px-12">
                  <SectionHeading
                    eyebrow={text.significanceLabel}
                    title={text.significanceTitle}
                    description={text.significanceDescription}
                    centered
                  />

                  <div className="mt-12 grid gap-6 md:grid-cols-3">
                    <InfoCard
                      icon={ShieldCheck}
                      number="01"
                      title={
                        isHindi ? "आत्मबल और साहस" : "Inner Strength & Courage"
                      }
                      description={
                        isHindi
                          ? "माँ की आराधना को आंतरिक शक्ति और साहस का प्रतीक माना जाता है।"
                          : "Worship represents inner strength, courage and confidence."
                      }
                    />

                    <InfoCard
                      icon={Sun}
                      number="02"
                      title={isHindi ? "सकारात्मक ऊर्जा" : "Positive Energy"}
                      description={
                        isHindi
                          ? "भक्ति और साधना मन में सकारात्मकता और शांति का भाव उत्पन्न करती है।"
                          : "Devotion and spiritual practice encourage positivity and peace."
                      }
                    />

                    <InfoCard
                      icon={BookOpen}
                      number="03"
                      title={isHindi ? "ज्ञान और विवेक" : "Wisdom & Awareness"}
                      description={
                        isHindi
                          ? "माँ की उपासना में विवेक, धैर्य और आत्मचिंतन को महत्व दिया जाता है।"
                          : "Worship emphasizes wisdom, patience and self-reflection."
                      }
                    />
                  </div>
                </div>
              </Reveal>
            </div>
          </section>

          {/* ---------------------------------------------
              FEATURES
          --------------------------------------------- */}

          <section className="relative py-20">
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
              <Reveal>
                <SectionHeading
                  eyebrow={text.featuresLabel}
                  title={text.featuresTitle}
                  centered
                />

                <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {features.map((feature, index) => (
                    <InfoCard
                      key={feature.title}
                      icon={feature.icon}
                      title={feature.title}
                      description={feature.description}
                      number={`0${index + 1}`}
                    />
                  ))}
                </div>
              </Reveal>
            </div>
          </section>

          {/* ---------------------------------------------
              DASHA MAHAVIDYA
          --------------------------------------------- */}

          <section className="relative py-20">
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
              <Reveal>
                <div className="rounded-3xl border border-[#d6ad62]/25 bg-[#24170e]/70 px-5 py-12 backdrop-blur-md sm:px-10">
                  <SectionHeading
                    eyebrow={text.mahavidyaLabel}
                    title={text.mahavidyaTitle}
                    description={text.mahavidyaDescription}
                    centered
                  />

                  <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
                    {mahavidyas.map((item, index) => (
                      <div
                        key={item.name}
                        className="group overflow-hidden rounded-2xl border border-[#d6ad62]/25 bg-[#100904]/55 transition duration-300 hover:-translate-y-2 hover:border-[#d6ad62]/65"
                      >
                        <div className="relative h-52 overflow-hidden">
                          <div
                            className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-110"
                            style={{
                              backgroundImage: `url('${item.image}')`,
                            }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#100904]/80 via-transparent to-transparent" />

                          <span className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-[#f2cf8b]/40 bg-[#24170e]/75 text-xs font-bold text-[#ffe6b7] backdrop-blur-md">
                            {index + 1}
                          </span>
                        </div>

                        <div className="p-4">
                          <h3 className="mb-2 text-base font-semibold text-[#ffe6b7]">
                            {item.name}
                          </h3>
                          <p className="text-xs leading-6 text-[#f3dfc2]/80">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-10 text-center">
                    <Link
                      href="/dasha-mahavidya"
                      className="inline-flex items-center gap-2 rounded-full border border-[#d6ad62]/50 bg-[#d6ad62]/10 px-7 py-3 font-semibold text-[#ffe6b7] transition hover:bg-[#d6ad62]/20"
                    >
                      {isHindi
                        ? "दस महाविद्याओं के बारे में जानें"
                        : "Explore Dasha Mahavidya"}
                      <ArrowRight size={18} />
                    </Link>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>

          {/* ---------------------------------------------
              POOJA SERVICES
          --------------------------------------------- */}

          <section className="relative py-20">
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
              <Reveal>
                <SectionHeading
                  eyebrow={text.poojaLabel}
                  title={text.poojaTitle}
                  description={text.poojaDescription}
                  centered
                />

                <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {poojas.map((pooja, index) => {
                    const Icon = pooja.icon;

                    return (
                      <div
                        key={pooja.title}
                        className="group relative overflow-hidden rounded-2xl border border-[#d6ad62]/25 bg-[#24170e]/75 p-7 shadow-lg backdrop-blur-md transition duration-300 hover:-translate-y-2 hover:border-[#e5bf73]/60 hover:bg-[#2c1c10]/85"
                      >
                        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#d6ad62]/5 transition group-hover:bg-[#d6ad62]/10" />

                        <div className="relative">
                          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#d6ad62]/30 bg-[#d6ad62]/10 text-[#f2cf8b]">
                            <Icon size={27} />
                          </div>

                          <span className="mb-3 block text-xs font-semibold tracking-[0.2em] text-[#d6ad62]">
                            POOJA 0{index + 1}
                          </span>

                          <h3 className="mb-3 text-xl font-semibold text-[#ffe6b7]">
                            {pooja.title}
                          </h3>

                          <p className="mb-7 text-sm leading-7 text-[#f3dfc2]/85">
                            {pooja.description}
                          </p>

                          <Link
                            href={pooja.href}
                            className="inline-flex items-center gap-2 font-semibold text-[#f2cf8b] transition group-hover:gap-3"
                          >
                            {isHindi ? "विस्तार से जानें" : "Explore Details"}
                            <ArrowRight size={17} />
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-12 text-center">
                  <Link
                    href="/pooja"
                    className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#f3d18e] to-[#d6ad62] px-8 py-4 font-bold text-[#281707] shadow-lg transition hover:-translate-y-1"
                  >
                    {text.viewAll}
                    <ArrowRight size={19} />
                  </Link>
                </div>
              </Reveal>
            </div>
          </section>

          {/* ---------------------------------------------
              BOOKING PROCESS
          --------------------------------------------- */}

          <section className="relative py-20">
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
              <Reveal>
                <div className="rounded-3xl border border-[#d6ad62]/25 bg-[#24170e]/70 px-6 py-12 backdrop-blur-md sm:px-10">
                  <SectionHeading
                    eyebrow={text.processLabel}
                    title={text.processTitle}
                    description={text.processDescription}
                    centered
                  />

                  <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {steps.map((step, index) => {
                      const Icon = step.icon;

                      return (
                        <div key={step.number} className="relative text-center">
                          <div className="relative mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-[#d6ad62]/40 bg-[#d6ad62]/10 text-[#f2cf8b] shadow-lg shadow-black/10">
                            <Icon size={30} />

                            <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#d6ad62] text-xs font-bold text-[#281707]">
                              {index + 1}
                            </span>
                          </div>

                          <h3 className="mb-3 text-lg font-semibold text-[#ffe6b7]">
                            {step.title}
                          </h3>

                          <p className="text-sm leading-7 text-[#f3dfc2]/80">
                            {step.description}
                          </p>

                          {index !== steps.length - 1 && (
                            <div className="absolute left-[70%] top-10 hidden w-[60%] border-t border-dashed border-[#d6ad62]/40 lg:block" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            </div>
          </section>

          {/* ---------------------------------------------
              HELPFUL INFORMATION
          --------------------------------------------- */}

          <section className="relative py-20">
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
              <Reveal>
                <SectionHeading
                  eyebrow={text.helpfulLabel}
                  title={text.helpfulTitle}
                  centered
                />

                <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {helpfulItems.map((item) => (
                    <InfoCard
                      key={item.title}
                      icon={item.icon}
                      title={item.title}
                      description={item.description}
                    />
                  ))}
                </div>
              </Reveal>
            </div>
          </section>

          {/* ---------------------------------------------
              DEVOTIONAL QUOTE
          --------------------------------------------- */}

          <section className="relative overflow-hidden py-20">
            <div className="mx-auto max-w-5xl px-5 sm:px-8">
              <Reveal>
                <div className="relative overflow-hidden rounded-3xl border border-[#d6ad62]/40 bg-[#24170e]/75 px-7 py-14 text-center shadow-2xl backdrop-blur-md sm:px-16">
                  <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full border border-[#d6ad62]/15" />
                  <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full border border-[#d6ad62]/15" />

                  <Quote
                    size={45}
                    className="mx-auto mb-7 text-[#d6ad62]"
                  />

                  <p className="relative text-xl font-medium leading-9 text-[#ffe6b7] sm:text-2xl sm:leading-10">
                    {text.quote}
                  </p>

                  <div className="mx-auto mt-8 h-px w-24 bg-gradient-to-r from-transparent via-[#d6ad62] to-transparent" />

                  <p className="mt-5 text-sm font-semibold tracking-widest text-[#d6ad62]">
                    {isHindi ? "जय माँ बगलामुखी" : "JAI MAA BAGLAMUKHI"}
                  </p>
                </div>
              </Reveal>
            </div>
          </section>

          {/* ---------------------------------------------
              FAQ
          --------------------------------------------- */}

          <section className="relative py-20">
            <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
              <Reveal>
                <div className="rounded-3xl border border-[#d6ad62]/25 bg-[#24170e]/70 px-5 py-12 backdrop-blur-md sm:px-10">
                  <SectionHeading
                    eyebrow={text.faqLabel}
                    title={text.faqTitle}
                    centered
                  />

                  <div className="mt-10 space-y-4">
                    {faqs.map((faq, index) => {
                      const isOpen = activeFaq === index;

                      return (
                        <div
                          key={faq.question}
                          className={`overflow-hidden rounded-2xl border transition ${
                            isOpen
                              ? "border-[#d6ad62]/55 bg-[#2c1c10]/85"
                              : "border-[#d6ad62]/20 bg-[#100904]/45"
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setActiveFaq(isOpen ? null : index)
                            }
                            aria-expanded={isOpen}
                            className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-7"
                          >
                            <span className="flex items-center gap-3 font-semibold text-[#ffe6b7]">
                              <CircleHelp
                                size={20}
                                className="shrink-0 text-[#d6ad62]"
                              />
                              {faq.question}
                            </span>

                            <ChevronDown
                              size={20}
                              className={`shrink-0 text-[#d6ad62] transition-transform ${
                                isOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>

                          <div
                            className={`grid transition-all duration-300 ${
                              isOpen
                                ? "grid-rows-[1fr] opacity-100"
                                : "grid-rows-[0fr] opacity-0"
                            }`}
                          >
                            <div className="overflow-hidden">
                              <p className="px-5 pb-6 text-sm leading-8 text-[#f3dfc2]/85 sm:px-7">
                                {faq.answer}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            </div>
          </section>

          {/* ---------------------------------------------
              FINAL CTA
          --------------------------------------------- */}

          <section className="relative overflow-hidden py-20 sm:py-24">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
              <Reveal>
                <div className="relative overflow-hidden rounded-3xl border border-[#d6ad62]/45 bg-[#24170e]/75 px-6 py-14 text-center shadow-2xl backdrop-blur-md sm:px-14 sm:py-20">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(214,173,98,0.12)_0%,transparent_70%)]" />

                  <div className="relative">
                    <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-full border border-[#d6ad62]/40 bg-[#d6ad62]/10 text-[#f2cf8b]">
                      <Flower2 size={32} />
                    </div>

                    <h2 className="mx-auto max-w-3xl text-3xl font-bold leading-tight text-[#ffe6b7] sm:text-4xl lg:text-5xl">
                      {text.ctaTitle}
                    </h2>

                    <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#f3dfc2]/90">
                      {text.ctaDescription}
                    </p>

                    <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
                      <Link
                        href="/pooja/booking"
                        className="inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#f3d18e] to-[#d6ad62] px-8 py-4 font-bold text-[#281707] shadow-lg transition hover:-translate-y-1"
                      >
                        <CalendarDays size={19} />
                        {text.booking}
                        <ArrowRight size={18} />
                      </Link>

                      <Link
                        href="/contact"
                        className="inline-flex items-center justify-center gap-3 rounded-full border border-[#d6ad62]/50 bg-[#100904]/35 px-8 py-4 font-semibold text-[#ffe6b7] transition hover:bg-[#d6ad62]/15"
                      >
                        <MessageCircle size={19} />
                        {text.contact}
                        <ArrowUpRight size={18} />
                      </Link>
                    </div>
                  </div>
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