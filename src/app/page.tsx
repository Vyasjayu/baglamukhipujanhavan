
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
  CircleCheck,
  Quote,
  Sun,
  MessageCircle,
  CircleHelp,
  ScrollText,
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
import CallButton from "@/components/CallButton";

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
      { threshold: 0.1 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* ---------------------------------------------
   Reusable Information Card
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
    <div className="group relative h-full overflow-hidden rounded-2xl border border-[#d6ad62]/25 bg-[#24170e]/75 p-5 shadow-lg shadow-black/10 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-[#e5bf73]/60 hover:bg-[#2c1c10]/85 sm:p-6">
      {number && (
        <span className="absolute right-5 top-3 text-4xl font-bold text-[#d6ad62]/15">
          {number}
        </span>
      )}

      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#d6ad62]/30 bg-[#d6ad62]/10 text-[#f2cf8b] transition group-hover:bg-[#d6ad62]/20">
        <Icon size={23} />
      </div>

      <h3 className="mb-3 text-lg font-semibold leading-snug text-[#ffe6b7]">
        {title}
      </h3>

      <p className="text-sm leading-7 text-[#f3dfc2]/90">
        {description}
      </p>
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

  /* ---------------------------------------------
     Page Text
  --------------------------------------------- */

  const text = {
    announcement: isHindi
      ? "माँ बगलामुखी पीताम्बरा पीठ में आपका स्वागत है"
      : "Welcome to Maa Baglamukhi Peetambara Peeth",

    heroTitle: isHindi
      ? "माँ बगलामुखी की दिव्य कृपा से जीवन में पाएं शक्ति और शांति"
      : "Experience Divine Power and Peace with Maa Baglamukhi",

    heroDescription: isHindi
      ? "माँ बगलामुखी की आराधना, पूजा, हवन और विशेष धार्मिक अनुष्ठानों के माध्यम से आध्यात्मिक ऊर्जा, आत्मविश्वास और सकारात्मकता का अनुभव करें। श्रद्धा और भक्ति के साथ अपनी पूजा से जुड़ी जानकारी प्राप्त करें।"
      : "Experience spiritual energy, confidence and positivity through Maa Baglamukhi worship, pooja, havan and special religious rituals. Discover traditional worship practices and get guidance for your spiritual journey.",

    explore: isHindi ? "पूजा सेवाएं देखें" : "Explore Pooja Services",
    booking: isHindi ? "पूजा बुक करें" : "Book Your Pooja",

    aboutLabel: isHindi ? "हमारे बारे में" : "About Us",
    aboutTitle: isHindi
      ? "माँ बगलामुखी की आराधना का पावन आध्यात्मिक केंद्र"
      : "A Sacred Spiritual Destination of Maa Baglamukhi",

    aboutDescription: isHindi
      ? "माँ बगलामुखी दस महाविद्याओं में आठवीं महाविद्या हैं। इन्हें पीताम्बरा देवी के नाम से भी जाना जाता है। माँ की उपासना भक्तों के लिए साहस, आत्मबल, सकारात्मकता और आध्यात्मिक शांति का प्रतीक मानी जाती है।"
      : "Maa Baglamukhi is the eighth Mahavidya among the ten Mahavidyas and is also known as Peetambara Devi. Devotees worship the Goddess as a symbol of courage, inner strength, positivity and spiritual peace.",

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
      ? "दस महाविद्याएं आदिशक्ति के दस दिव्य स्वरूप हैं। प्रत्येक स्वरूप का अपना विशिष्ट आध्यात्मिक महत्व, स्वरूप और उपासना परंपरा है।"
      : "The Dasha Mahavidyas represent ten divine forms of Adi Shakti. Each form has its own spiritual significance, symbolism and traditional worship practices.",

    poojaLabel: isHindi ? "पूजा एवं अनुष्ठान" : "Pooja & Rituals",
    poojaTitle: isHindi
      ? "विशेष पूजा और हवन सेवाएं"
      : "Special Pooja and Havan Services",

    poojaDescription: isHindi
      ? "विभिन्न धार्मिक अवसरों और आध्यात्मिक आवश्यकताओं के अनुसार पूजा, हवन और वैदिक अनुष्ठानों की जानकारी प्राप्त करें।"
      : "Explore pooja, havan and Vedic rituals performed according to religious occasions and spiritual requirements. Learn about the purpose and arrangements of different rituals.",

    viewAll: isHindi ? "सभी पूजा देखें" : "View All Poojas",

    processLabel: isHindi ? "बुकिंग प्रक्रिया" : "Booking Process",
    processTitle: isHindi
      ? "पूजा बुक करना अब आसान"
      : "Booking Your Pooja Is Simple",

    processDescription: isHindi
      ? "अपनी पसंद की पूजा चुनें और हमारी टीम से संपर्क करके तिथि, विधि और आयोजन से जुड़ी आवश्यक जानकारी प्राप्त करें।"
      : "Choose your preferred pooja and connect with our team to understand the date, rituals and arrangements.",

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
      ? "विशेष पूजा, हवन और धार्मिक अनुष्ठानों की जानकारी, उपलब्धता और बुकिंग के लिए आज ही संपर्क करें। हमारी टीम आपकी आवश्यकताओं के अनुसार जानकारी प्रदान करेगी।"
      : "Contact us for information, availability and booking of special pooja, havan and religious rituals. Our team will help you understand the available arrangements.",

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
        ? "धार्मिक परंपराओं और पूजा विधियों के अनुसार अनुष्ठानों की जानकारी दी जाती है। पूजा के प्रकार, संकल्प, मंत्र-जाप और हवन की प्रक्रिया को समझने में सहायता मिलती है।"
        : "Learn about rituals based on traditional religious practices. Get guidance about the type of pooja, sankalp, mantra recitation and havan arrangements.",
    },
    {
      icon: HandHeart,
      title: isHindi ? "श्रद्धा और समर्पण" : "Faith & Devotion",
      description: isHindi
        ? "प्रत्येक धार्मिक सेवा में श्रद्धा, सम्मान और समर्पण को प्राथमिकता दी जाती है। भक्तों को पूजा से जुड़ी जानकारी सरल और स्पष्ट तरीके से उपलब्ध कराने का प्रयास रहता है।"
        : "Faith, respect and devotion are at the heart of every service. We aim to make pooja-related information clear and accessible for devotees.",
    },
    {
      icon: BookOpen,
      title: isHindi ? "वैदिक परंपरा" : "Vedic Traditions",
      description: isHindi
        ? "प्राचीन वैदिक परंपराओं, धार्मिक मान्यताओं और पूजा पद्धतियों का सम्मान किया जाता है। प्रत्येक अनुष्ठान की प्रक्रिया और उसके पारंपरिक महत्व को समझने में सहायता मिलती है।"
        : "We respect ancient Vedic traditions, religious beliefs and worship practices. Discover the traditional process and significance associated with different rituals.",
    },
    {
      icon: Heart,
      title: isHindi ? "भक्तों की सुविधा" : "Devotee Support",
      description: isHindi
        ? "पूजा की जानकारी, बुकिंग, तिथि, सामग्री और आयोजन से जुड़ी आवश्यक बातों के लिए सहयोग उपलब्ध है। भक्त अपनी आवश्यकताओं के अनुसार जानकारी प्राप्त कर सकते हैं।"
        : "Get assistance with pooja information, booking, dates, materials and arrangements. Devotees can discuss their requirements and understand the available options.",
    },
  ];

  /* ---------------------------------------------
     Mahavidya
  --------------------------------------------- */

  const mahavidyas = [
    {
      name: isHindi ? "माँ काली" : "Maa Kali",
      description: isHindi
        ? "शक्ति, परिवर्तन और काल की अधिष्ठात्री देवी। माँ काली का स्वरूप साहस, निर्भयता और बुराई पर शक्ति की विजय का प्रतीक माना जाता है।"
        : "Goddess of power, transformation and time. Maa Kali represents courage, fearlessness and the victory of divine strength.",
      image: "/images/kali.jpg",
    },
    {
      name: isHindi ? "माँ तारा" : "Maa Tara",
      description: isHindi
        ? "करुणा, ज्ञान और संरक्षण का दिव्य स्वरूप। माँ तारा को मार्गदर्शन, आध्यात्मिक ज्ञान और संकटों से पार लगाने वाली शक्ति के रूप में पूजा जाता है।"
        : "Divine form of compassion, wisdom and protection. Maa Tara is worshipped as a source of guidance and spiritual knowledge.",
      image: "/images/tara.jpg",
    },
    {
      name: isHindi ? "माँ त्रिपुर सुंदरी" : "Maa Tripura Sundari",
      description: isHindi
        ? "सौंदर्य, चेतना और दिव्य ऊर्जा का स्वरूप। माँ त्रिपुर सुंदरी को श्रीविद्या परंपरा में विशेष स्थान प्राप्त है।"
        : "Goddess of beauty, consciousness and divine energy. Maa Tripura Sundari holds an important place in the Shri Vidya tradition.",
      image: "/images/tripura-sundari.jpg",
    },
    {
      name: isHindi ? "माँ भुवनेश्वरी" : "Maa Bhuvaneshwari",
      description: isHindi
        ? "समस्त ब्रह्मांड की अधिष्ठात्री देवी। माँ भुवनेश्वरी को सृष्टि, विस्तार और ब्रह्मांडीय चेतना के दिव्य स्वरूप के रूप में जाना जाता है।"
        : "Goddess of the entire universe. Maa Bhuvaneshwari represents creation, cosmic space and universal consciousness.",
      image: "/images/Bhuvaneshwari.jpg",
    },
    {
      name: isHindi ? "माँ छिन्नमस्ता" : "Maa Chhinnamasta",
      description: isHindi
        ? "त्याग, आत्मबल और आत्मबोध का प्रतीक। उनका स्वरूप जीवन की ऊर्जा, समर्पण और आध्यात्मिक जागृति का संदेश देता है।"
        : "Symbol of sacrifice, inner strength and self-realization. Her form represents life energy, devotion and spiritual awakening.",
      image: "/images/Chhinnamasta.jpg",
    },
    {
      name: isHindi ? "माँ त्रिपुर भैरवी" : "Maa Tripur Bhairavi",
      description: isHindi
        ? "तपस्या, शक्ति और साधना का स्वरूप। माँ भैरवी का स्वरूप अनुशासन, संकल्प और आध्यात्मिक साधना के महत्व को दर्शाता है।"
        : "Divine form of discipline, power and devotion. Maa Bhairavi represents determination, spiritual discipline and dedicated practice.",
      image: "/images/Bhairavi.jpg",
    },
    {
      name: isHindi ? "माँ धूमावती" : "Maa Dhumavati",
      description: isHindi
        ? "वैराग्य और जीवन के गूढ़ सत्य का स्वरूप। माँ धूमावती का आध्यात्मिक स्वरूप संसार की अस्थिरता और आत्मचिंतन का बोध कराता है।"
        : "Goddess representing detachment and deeper truths. Maa Dhumavati reminds devotees of reflection and the impermanent nature of life.",
      image: "/images/Dhumavati.jpg",
    },
    {
      name: isHindi ? "माँ बगलामुखी" : "Maa Baglamukhi",
      description: isHindi
        ? "दस महाविद्याओं में आठवीं महाविद्या। माँ पीताम्बरा को वाणी, विवेक, आत्मबल और स्तंभन शक्ति से संबंधित देवी के रूप में पूजा जाता है।"
        : "The eighth Mahavidya among the ten divine forms. Maa Peetambara is worshipped in connection with wisdom, speech and inner strength.",
      image: "/images/baglamukhi.jpg",
    },
    {
      name: isHindi ? "माँ मातंगी" : "Maa Matangi",
      description: isHindi
        ? "ज्ञान, कला और वाणी की अधिष्ठात्री देवी। माँ मातंगी को संगीत, रचनात्मकता, अभिव्यक्ति और विद्या से जोड़ा जाता है।"
        : "Goddess of knowledge, arts and speech. Maa Matangi is associated with music, creativity, expression and learning.",
      image: "/images/Matangi.jpg",
    },
    {
      name: isHindi ? "माँ कमला" : "Maa Kamala",
      description: isHindi
        ? "समृद्धि और ऐश्वर्य का दिव्य स्वरूप। माँ कमला को सौभाग्य, समृद्धि, शुभता और आध्यात्मिक संपन्नता की देवी माना जाता है।"
        : "Divine form of prosperity and abundance. Maa Kamala represents auspiciousness, good fortune and spiritual abundance.",
      image: "/images/Kamala.jpg",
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
        ? "माँ बगलामुखी को समर्पित विशेष हवन अनुष्ठान। इसमें पारंपरिक पूजा, संकल्प, मंत्र-जाप और हवन विधि से जुड़ी जानकारी प्राप्त करें। आयोजन की सामग्री और अवधि के बारे में भी पहले चर्चा की जा सकती है।"
        : "A special havan ritual dedicated to Maa Baglamukhi. Learn about traditional worship, sankalp, mantra recitation and havan arrangements. Details about materials and duration can be discussed in advance.",
      href: "/pooja-havan",
    },
    {
      icon: Flower2,
      title: isHindi ? "बगलामुखी पूजा" : "Baglamukhi Pooja",
      description: isHindi
        ? "माँ पीताम्बरा की पारंपरिक पूजा और आराधना। पूजा की विधि, संकल्प, आवश्यक सामग्री और आयोजन से जुड़ी जानकारी प्राप्त करें।"
        : "Traditional worship and prayers dedicated to Peetambara Devi. Get information about the worship process, sankalp, required materials and arrangements.",
      href: "/pooja-havan",
    },
    {
      icon: Sun,
      title: isHindi ? "नवग्रह शांति पूजा" : "Navgraha Shanti Pooja",
      description: isHindi
        ? "नवग्रहों की शांति और पारंपरिक धार्मिक मान्यताओं के अनुसार किया जाने वाला अनुष्ठान। इसमें पूजा विधि, मंत्र-जाप और हवन से जुड़ी जानकारी प्राप्त करें।"
        : "A traditional ritual associated with Navgraha Shanti. Learn about the pooja process, mantra recitation and havan arrangements followed for the ceremony.",
      href: "/pooja-havan",
    },
    {
      icon: Sparkles,
      title: isHindi ? "विशेष अनुष्ठान" : "Special Anushthan",
      description: isHindi
        ? "विशेष धार्मिक अवसरों और भक्तों की आवश्यकताओं के अनुसार आयोजित अनुष्ठान। पूजा के स्वरूप, अवधि और आयोजन की प्रक्रिया की जानकारी प्राप्त करें।"
        : "Special religious rituals arranged according to occasions and devotees' requirements. Understand the ritual format, duration and arrangements before planning.",
      href: "/pooja-havan",
    },
    {
      icon: BookOpen,
      title: isHindi ? "दुर्गा सप्तशती पाठ" : "Durga Saptashati Path",
      description: isHindi
        ? "माँ दुर्गा की आराधना के लिए पवित्र दुर्गा सप्तशती पाठ। पाठ की परंपरा, संकल्प, आयोजन और आवश्यक पूजा सामग्री के बारे में जानकारी प्राप्त करें।"
        : "Sacred recitation dedicated to Maa Durga. Learn about the traditional path, sankalp, arrangements and pooja materials required for the recitation.",
      href: "/pooja-havan",
    },
    {
      icon: Crown,
      title: isHindi ? "महाविद्या साधना पूजा" : "Mahavidya Pooja",
      description: isHindi
        ? "दस महाविद्याओं के दिव्य स्वरूपों की पारंपरिक आराधना। अलग-अलग महाविद्याओं की पूजा परंपरा और उनसे जुड़े आध्यात्मिक महत्व की जानकारी प्राप्त करें।"
        : "Worship dedicated to the divine forms of the Dasha Mahavidyas. Explore their traditional worship practices and individual spiritual significance.",
      href: "/pooja-havan",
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
        ? "अपनी आवश्यकता और धार्मिक अवसर के अनुसार पूजा या हवन चुनें। अलग-अलग अनुष्ठानों की जानकारी पढ़ें और अपनी पसंद तय करें।"
        : "Select a pooja or havan according to your requirements and occasion. Review the available ritual details before making your choice.",
    },
    {
      number: "02",
      icon: MessageCircle,
      title: isHindi ? "संपर्क करें" : "Contact Us",
      description: isHindi
        ? "पूजा की विधि, सामग्री, उपलब्धता और आयोजन से जुड़ी जानकारी के लिए हमारी टीम से संपर्क करें।"
        : "Connect with our team to discuss the ritual process, materials, availability and other arrangements.",
    },
    {
      number: "03",
      icon: CalendarDays,
      title: isHindi ? "तिथि तय करें" : "Schedule Date",
      description: isHindi
        ? "अपनी सुविधानुसार पूजा की तिथि और समय के बारे में चर्चा करें। शुभ तिथि के लिए पंचांग संबंधी जानकारी भी प्राप्त करें।"
        : "Discuss a suitable date and time for your pooja. You can also ask for information related to auspicious dates.",
    },
    {
      number: "04",
      icon: CircleCheck,
      title: isHindi ? "बुकिंग पूरी करें" : "Complete Booking",
      description: isHindi
        ? "आवश्यक जानकारी और आयोजन की पुष्टि के बाद अपनी पूजा की बुकिंग पूरी करें। आयोजन से पहले जरूरी निर्देश प्राप्त करें।"
        : "Complete your booking after confirming the required details and arrangements. Receive the necessary instructions before the ceremony.",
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
        ? "पूजा और हवन की तिथि धार्मिक पंचांग, पर्व और उपलब्धता के अनुसार तय करें। किसी विशेष मुहूर्त की आवश्यकता होने पर पहले चर्चा करें।"
        : "Plan pooja and havan dates according to the religious calendar, festivals and availability. Discuss in advance if you require a specific muhurat.",
    },
    {
      icon: Clock,
      title: isHindi ? "समय और अवधि" : "Time & Duration",
      description: isHindi
        ? "प्रत्येक अनुष्ठान की अवधि और समय पूजा के प्रकार, मंत्र-जाप और हवन की प्रक्रिया के अनुसार अलग हो सकता है। बुकिंग से पहले इसकी जानकारी लें।"
        : "The timing and duration may vary depending on the ritual, mantra recitation and havan process. Ask about the expected duration before booking.",
    },
    {
      icon: MapPin,
      title: isHindi ? "स्थान की जानकारी" : "Location Details",
      description: isHindi
        ? "पूजा मंदिर, घर या निर्धारित स्थान पर आयोजित हो सकती है। आयोजन से पहले स्थान, यात्रा और अन्य व्यवस्थाओं से संबंधित जानकारी प्राप्त करें।"
        : "Pooja arrangements may depend on the temple, home or selected venue. Confirm the location, travel requirements and other arrangements in advance.",
    },
    {
      icon: Phone,
      title: isHindi ? "पूर्व संपर्क" : "Prior Communication",
      description: isHindi
        ? "पूजा की सामग्री, विधि, पंडित जी की उपलब्धता और अन्य आवश्यकताओं के बारे में पहले चर्चा करें, ताकि आयोजन की तैयारी सही तरीके से हो सके।"
        : "Discuss pooja materials, the ritual process, priest availability and other requirements beforehand so that the arrangements can be planned properly.",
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
        ? "माँ बगलामुखी दस महाविद्याओं में आठवीं महाविद्या हैं। उन्हें पीताम्बरा देवी भी कहा जाता है। भक्त उनकी आराधना साहस, आत्मबल, विवेक और आध्यात्मिक शक्ति के लिए करते हैं। उनकी उपासना भारतीय शक्ति परंपरा में विशेष महत्व रखती है।"
        : "Maa Baglamukhi is the eighth among the ten Mahavidyas and is also known as Peetambara Devi. Devotees worship her for courage, inner strength, wisdom and spiritual power. Her worship holds a special place in the Shakta tradition.",
    },
    {
      question: isHindi
        ? "बगलामुखी पूजा और हवन कैसे बुक करें?"
        : "How can I book Baglamukhi Pooja or Havan?",
      answer: isHindi
        ? "आप वेबसाइट के पूजा और हवन पेज पर जाकर अपनी पसंद का अनुष्ठान चुन सकते हैं। इसके बाद बुकिंग या संपर्क पेज के माध्यम से हमारी टीम से बात करें। आपको पूजा की विधि, तिथि, उपलब्धता, सामग्री और आयोजन से जुड़ी जानकारी दी जाएगी।"
        : "Visit the pooja and havan page to select your preferred ritual. Then contact our team through the booking or contact page. You can discuss the ritual process, date, availability, materials and arrangements.",
    },
    {
      question: isHindi
        ? "क्या पूजा ऑनलाइन और ऑफलाइन दोनों तरह से उपलब्ध है?"
        : "Are online and offline pooja options available?",
      answer: isHindi
        ? "पूजा की उपलब्धता और आयोजन के तरीके के लिए कृपया पहले संपर्क करें। अनुष्ठान के प्रकार और स्थान के अनुसार उपलब्ध विकल्प अलग हो सकते हैं। हमारी टीम आपको वर्तमान व्यवस्थाओं की जानकारी देगी।"
        : "Please contact us to confirm the available arrangements and options for conducting the pooja. Available options may differ depending on the ritual and location. Our team can share the current details.",
    },
    {
      question: isHindi
        ? "पूजा के लिए कौन-कौन सी सामग्री चाहिए?"
        : "What materials are required for the pooja?",
      answer: isHindi
        ? "पूजा की सामग्री अनुष्ठान के प्रकार के अनुसार अलग-अलग हो सकती है। सामान्य पूजा सामग्री के साथ कुछ विशेष अनुष्ठानों में हवन सामग्री, पुष्प, फल, प्रसाद और अन्य वस्तुओं की आवश्यकता हो सकती है। बुकिंग के समय आपको आवश्यक सामग्री की जानकारी दी जाएगी।"
        : "The required materials vary depending on the ritual. Along with regular pooja items, some ceremonies may require havan materials, flowers, fruits, prasad and other items. You will receive the relevant details during the booking process.",
    },
    {
      question: isHindi
        ? "पूजा की कीमत कैसे पता करें?"
        : "How can I know the pooja price?",
      answer: isHindi
        ? "पूजा की लागत अनुष्ठान के प्रकार, अवधि, सामग्री, पंडित जी की व्यवस्था और आयोजन के स्थान पर निर्भर कर सकती है। सही जानकारी और उपलब्ध विकल्पों के लिए कृपया हमारी टीम से संपर्क करें।"
        : "The cost depends on the ritual, duration, materials, priest arrangements and location. Please contact our team for accurate pricing and available options.",
    },
    {
      question: isHindi
        ? "क्या पूजा की तिथि पहले से निर्धारित करनी होगी?"
        : "Should I schedule the pooja date in advance?",
      answer: isHindi
        ? "हाँ, बेहतर व्यवस्था के लिए पूजा की तिथि और समय पहले से तय करना उचित रहता है। विशेष पर्वों और शुभ अवसरों पर उपलब्धता अलग हो सकती है, इसलिए पहले संपर्क करके जानकारी प्राप्त करें।"
        : "Yes, scheduling the date and time in advance is recommended for better arrangements. Availability may vary during festivals and auspicious occasions, so contact us early.",
    },
  ];

  return (
    <div className="relative isolate min-h-screen overflow-x-hidden bg-[#100904] text-[#fff0d9]">

      {/* ---------------------------------------------
          GLOBAL MATAJI IMAGE BACKGROUND
          Video is only in Hero Section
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

        <div className="absolute inset-0 bg-[#100904]/50" />

        <div className="absolute inset-0 bg-gradient-to-b from-[#100904]/25 via-[#100904]/35 to-[#100904]/65" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(214,173,98,0.12)_0%,rgba(16,9,4,0.15)_65%,rgba(16,9,4,0.35)_100%)]" />
      </div>

      <div className="relative z-10">
        <Header />

        <main>

          {/* ---------------------------------------------
              HERO SECTION
          --------------------------------------------- */}

          <section className="relative isolate flex min-h-[600px] items-center overflow-hidden border-b border-[#d6ad62]/25 bg-[#100904] sm:min-h-[650px] lg:min-h-[690px]">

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

            <div className="pointer-events-none absolute inset-0 z-10 bg-[#100904]/25" />
            <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#100904]/65 via-[#100904]/25 to-transparent" />
            <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#100904]/60 via-transparent to-[#100904]/10" />

            <div className="relative z-20 mx-auto flex min-h-[600px] w-full max-w-7xl items-center px-5 py-16 sm:min-h-[650px] sm:px-8 lg:min-h-[690px] lg:px-10">

              <Reveal>
                <div className="mx-auto max-w-4xl text-center lg:mx-0 lg:text-left">

                  <div className="mb-6 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[#f2cf8b]/40 bg-[#24170e]/55 px-5 py-3 text-sm font-medium text-[#ffe2ad] shadow-lg backdrop-blur-md">
                    <Sparkles size={16} className="text-[#f5d28e]" />
                    {text.announcement}
                    <Sparkles size={16} className="text-[#f5d28e]" />
                  </div>

                  <h1 className="mb-6 text-4xl font-bold leading-[1.2] text-white drop-shadow-[0_3px_15px_rgba(0,0,0,0.75)] sm:text-5xl lg:text-6xl xl:text-7xl">
                    {text.heroTitle}
                  </h1>

                  <p className="mx-auto mb-8 max-w-3xl text-base leading-8 text-[#fff4e5] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] sm:text-lg lg:mx-0 lg:text-xl">
                    {text.heroDescription}
                  </p>

                  <div className="flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">

                    <Link
                      href="/pooja-havan"
                      className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#f3d18e] to-[#d6ad62] px-8 py-4 font-bold text-[#281707] shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-[#d6ad62]/30"
                    >
                      <Flower2 size={19} />
                      {text.explore}
                      <ArrowRight size={18} className="transition group-hover:translate-x-1" />
                    </Link>

                    <Link
                      href="/booking"
                      className="group inline-flex items-center justify-center gap-3 rounded-full border border-[#f2cf8b]/65 bg-[#24170e]/55 px-8 py-4 font-semibold text-white backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-[#24170e]/75"
                    >
                      <CalendarDays size={19} />
                      {text.booking}
                      <ArrowUpRight size={18} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </Link>

                  </div>

                  <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-4 text-sm text-[#fff0d9] lg:justify-start">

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

            <div className="pointer-events-none absolute bottom-5 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs tracking-[0.25em] text-[#ffe6b7]/80 sm:flex">
              <span>{isHindi ? "आगे देखें" : "SCROLL TO EXPLORE"}</span>
              <ChevronDown className="animate-bounce" size={20} />
            </div>

          </section>

          {/* ---------------------------------------------
              ABOUT SECTION
          --------------------------------------------- */}

          <section className="relative py-8 sm:py-10">
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
              <Reveal>
                <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">

                  <div className="relative overflow-hidden rounded-3xl border border-[#d6ad62]/35 bg-[#24170e]/60 p-3 shadow-2xl backdrop-blur-md">
                    <div className="relative min-h-[320px] overflow-hidden rounded-2xl sm:min-h-[420px]">
                      <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{
                          backgroundImage: "url('/images/baglamukhi.jpg')",
                        }}
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-[#100904]/75 via-transparent to-transparent" />

                      <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-[#f2cf8b]/30 bg-[#24170e]/70 p-4 backdrop-blur-md sm:p-5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#d6ad62]/15 text-[#f5d28e]">
                            <Flower2 size={25} />
                          </div>

                          <div>
                            <p className="font-semibold text-[#ffe6b7]">
                              {isHindi ? "जय माँ बगलामुखी" : "Jai Maa Baglamukhi"}
                            </p>
                            <p className="mt-1 text-xs text-[#f3dfc2]/80">
                              {isHindi ? "माँ पीताम्बरा की कृपा" : "Blessings of Maa Peetambara"}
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

                    <p className="mt-4 text-sm leading-8 text-[#f3dfc2]/90 sm:text-base">
                      {isHindi
                        ? "माँ बगलामुखी की उपासना भारतीय सनातन परंपरा में विशेष स्थान रखती है। भक्त माँ के चरणों में श्रद्धा अर्पित कर जीवन में विवेक, धैर्य और आत्मविश्वास की कामना करते हैं। पूजा और हवन जैसे अनुष्ठान भक्तों को अपनी आस्था और आध्यात्मिक परंपरा से जुड़ने का अवसर प्रदान करते हैं।"
                        : "Worship of Maa Baglamukhi holds a special place in the Sanatan tradition. Devotees offer their prayers with faith and seek wisdom, patience and confidence. Rituals such as pooja and havan provide an opportunity to connect with spiritual beliefs and traditions."}
                    </p>

                    <Link
                      href="/about"
                      className="mt-6 inline-flex items-center gap-3 rounded-full border border-[#d6ad62]/50 bg-[#24170e]/65 px-6 py-3 font-semibold text-[#ffe2ad] backdrop-blur-md transition hover:bg-[#d6ad62]/20"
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

          <section className="relative py-8 sm:py-10">
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
              <Reveal>
                <div className="rounded-3xl border border-[#d6ad62]/25 bg-[#24170e]/70 px-5 py-9 shadow-xl backdrop-blur-md sm:px-10 sm:py-11">

                  <SectionHeading
                    eyebrow={text.significanceLabel}
                    title={text.significanceTitle}
                    description={text.significanceDescription}
                    centered
                  />

                  <div className="mt-8 grid gap-5 md:grid-cols-3">
                    <InfoCard
                      icon={ShieldCheck}
                      number="01"
                      title={isHindi ? "आत्मबल और साहस" : "Inner Strength & Courage"}
                      description={
                        isHindi
                          ? "माँ की आराधना को आंतरिक शक्ति और साहस का प्रतीक माना जाता है। भक्त प्रार्थना के माध्यम से अपने मन में धैर्य, आत्मविश्वास और कठिन परिस्थितियों का सामना करने की प्रेरणा प्राप्त करते हैं।"
                          : "Worship represents inner strength, courage and confidence. Devotees seek inspiration to develop patience, confidence and the ability to face difficult situations."
                      }
                    />

                    <InfoCard
                      icon={Sun}
                      number="02"
                      title={isHindi ? "सकारात्मक ऊर्जा" : "Positive Energy"}
                      description={
                        isHindi
                          ? "भक्ति, मंत्र-जाप और साधना मन में सकारात्मकता और शांति का भाव उत्पन्न करने में सहायक माने जाते हैं। नियमित प्रार्थना आत्मचिंतन और एकाग्रता का अवसर प्रदान करती है।"
                          : "Devotion, mantra recitation and spiritual practice are considered ways to encourage positivity and peace. Regular prayer offers an opportunity for reflection and concentration."
                      }
                    />

                    <InfoCard
                      icon={BookOpen}
                      number="03"
                      title={isHindi ? "ज्ञान और विवेक" : "Wisdom & Awareness"}
                      description={
                        isHindi
                          ? "माँ की उपासना में विवेक, धैर्य और आत्मचिंतन को महत्व दिया जाता है। धार्मिक परंपराओं से जुड़कर भक्त आध्यात्मिक ज्ञान और जीवन मूल्यों को समझने का प्रयास करते हैं।"
                          : "Worship emphasizes wisdom, patience and self-reflection. Through spiritual traditions, devotees explore knowledge, values and a deeper understanding of life."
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

          <section className="relative py-8 sm:py-10">
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
              <Reveal>
                <SectionHeading
                  eyebrow={text.featuresLabel}
                  title={text.featuresTitle}
                  centered
                />

                <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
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

          <section className="relative py-8 sm:py-10">
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
              <Reveal>
                <div className="rounded-3xl border border-[#d6ad62]/25 bg-[#24170e]/70 px-5 py-9 backdrop-blur-md sm:px-8 sm:py-11">

                  <SectionHeading
                    eyebrow={text.mahavidyaLabel}
                    title={text.mahavidyaTitle}
                    description={text.mahavidyaDescription}
                    centered
                  />

                  <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
                    {mahavidyas.map((item, index) => (
                      <div
                        key={item.name}
                        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#d6ad62]/25 bg-[#100904]/55 transition duration-300 hover:-translate-y-1 hover:border-[#d6ad62]/65"
                      >
                        <div className="relative h-52 shrink-0 overflow-hidden">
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

                        <div className="flex flex-1 flex-col p-4">
                          <h3 className="mb-2 text-base font-semibold text-[#ffe6b7]">
                            {item.name}
                          </h3>

                          <p className="text-xs leading-6 text-[#f3dfc2]/85">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 text-center">
                    <Link
                      href="/dashamahavidya"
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

          <section className="relative py-8 sm:py-10">
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
              <Reveal>
                <SectionHeading
                  eyebrow={text.poojaLabel}
                  title={text.poojaTitle}
                  description={text.poojaDescription}
                  centered
                />

                <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {poojas.map((pooja, index) => {
                    const Icon = pooja.icon;

                    return (
                      <div
                        key={pooja.title}
                        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#d6ad62]/25 bg-[#24170e]/75 p-5 shadow-lg backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-[#e5bf73]/60 hover:bg-[#2c1c10]/85 sm:p-6"
                      >
                        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#d6ad62]/5 transition group-hover:bg-[#d6ad62]/10" />

                        <div className="relative flex flex-1 flex-col">
                          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#d6ad62]/30 bg-[#d6ad62]/10 text-[#f2cf8b]">
                            <Icon size={27} />
                          </div>

                          <span className="mb-3 block text-xs font-semibold tracking-[0.2em] text-[#d6ad62]">
                            POOJA 0{index + 1}
                          </span>

                          <h3 className="mb-3 text-xl font-semibold text-[#ffe6b7]">
                            {pooja.title}
                          </h3>

                          <p className="mb-6 flex-1 text-sm leading-7 text-[#f3dfc2]/90">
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

                <div className="mt-8 text-center">
                  <Link
                    href="/pooja-havan"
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

          <section className="relative py-8 sm:py-10">
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
              <Reveal>
                <div className="rounded-3xl border border-[#d6ad62]/25 bg-[#24170e]/70 px-5 py-9 backdrop-blur-md sm:px-8 sm:py-11">

                  <SectionHeading
                    eyebrow={text.processLabel}
                    title={text.processTitle}
                    description={text.processDescription}
                    centered
                  />

                  <div className="mt-9 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
                    {steps.map((step, index) => {
                      const Icon = step.icon;

                      return (
                        <div key={step.number} className="relative text-center">
                          <div className="relative mx-auto mb-5 flex h-18 w-18 items-center justify-center rounded-full border border-[#d6ad62]/40 bg-[#d6ad62]/10 text-[#f2cf8b] shadow-lg shadow-black/10">
                            <Icon size={30} />

                            <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#d6ad62] text-xs font-bold text-[#281707]">
                              {index + 1}
                            </span>
                          </div>

                          <h3 className="mb-2 text-lg font-semibold text-[#ffe6b7]">
                            {step.title}
                          </h3>

                          <p className="text-sm leading-7 text-[#f3dfc2]/85">
                            {step.description}
                          </p>

                          {index !== steps.length - 1 && (
                            <div className="absolute left-[70%] top-9 hidden w-[60%] border-t border-dashed border-[#d6ad62]/40 lg:block" />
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

          <section className="relative py-8 sm:py-10">
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
              <Reveal>
                <SectionHeading
                  eyebrow={text.helpfulLabel}
                  title={text.helpfulTitle}
                  centered
                />

                <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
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

          <section className="relative overflow-hidden py-8 sm:py-10">
            <div className="mx-auto max-w-5xl px-5 sm:px-8">
              <Reveal>
                <div className="relative overflow-hidden rounded-3xl border border-[#d6ad62]/40 bg-[#24170e]/75 px-6 py-10 text-center shadow-2xl backdrop-blur-md sm:px-12 sm:py-12">

                  <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full border border-[#d6ad62]/15" />
                  <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full border border-[#d6ad62]/15" />

                  <Quote size={42} className="mx-auto mb-5 text-[#d6ad62]" />

                  <p className="relative text-xl font-medium leading-9 text-[#ffe6b7] sm:text-2xl sm:leading-10">
                    {text.quote}
                  </p>

                  <div className="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-[#d6ad62] to-transparent" />

                  <p className="mt-4 text-sm font-semibold tracking-widest text-[#d6ad62]">
                    {isHindi ? "जय माँ बगलामुखी" : "JAI MAA BAGLAMUKHI"}
                  </p>

                </div>
              </Reveal>
            </div>
          </section>

          {/* ---------------------------------------------
              FAQ
          --------------------------------------------- */}

          <section className="relative py-8 sm:py-10">
            <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
              <Reveal>
                <div className="rounded-3xl border border-[#d6ad62]/25 bg-[#24170e]/70 px-5 py-9 backdrop-blur-md sm:px-8 sm:py-11">

                  <SectionHeading
                    eyebrow={text.faqLabel}
                    title={text.faqTitle}
                    centered
                  />

                  <div className="mt-8 space-y-3">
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
                            onClick={() => setActiveFaq(isOpen ? null : index)}
                            aria-expanded={isOpen}
                            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                          >
                            <span className="flex items-center gap-3 font-semibold leading-6 text-[#ffe6b7]">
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
                              <p className="px-5 pb-5 text-sm leading-8 text-[#f3dfc2]/90 sm:px-6">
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

          <section className="relative overflow-hidden py-8 sm:py-10">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
              <Reveal>
                <div className="relative overflow-hidden rounded-3xl border border-[#d6ad62]/45 bg-[#24170e]/75 px-6 py-10 text-center shadow-2xl backdrop-blur-md sm:px-12 sm:py-14">

                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(214,173,98,0.12)_0%,transparent_70%)]" />

                  <div className="relative">

                    <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#d6ad62]/40 bg-[#d6ad62]/10 text-[#f2cf8b]">
                      <Flower2 size={32} />
                    </div>

                    <h2 className="mx-auto max-w-3xl text-3xl font-bold leading-tight text-[#ffe6b7] sm:text-4xl lg:text-5xl">
                      {text.ctaTitle}
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#f3dfc2]/90">
                      {text.ctaDescription}
                    </p>

                    <div className="mt-7 flex flex-col justify-center gap-4 sm:flex-row">

                      <Link
                        href="/booking"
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
        <CallButton />
        <WhatsAppButton />
      </div>
    </div>
  );
}
