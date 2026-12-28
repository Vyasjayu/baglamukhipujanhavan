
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
  Landmark,
  Quote,
  Sun,
  MessageCircle,
  CircleHelp,
  ScrollText,
  Users,
  CheckCircle2,
  Star,
  Clock,
  MoveUpRight,
} from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SectionHeading from "@/components/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";

/* ---------------- REVEAL ANIMATION ---------------- */

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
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
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
      }}
      className={`${className} transition-all duration-700 ease-out ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-10 opacity-0"
      }`}
    >
      {children}
    </div>
  );
}

/* ---------------- HOME PAGE ---------------- */

export default function Home() {
  const { lang } = useLanguage();
  const isHindi = lang === "hi";

  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const text = {
    announcement: isHindi
      ? "माँ बगलामुखी की पावन उपासना में आपका स्वागत है"
      : "WELCOME TO THE SACRED WORLD OF MAA BAGLAMUKHI",

    heroTitle: isHindi
      ? "माँ बगलामुखी की दिव्य कृपा"
      : "The Divine Grace of Maa Baglamukhi",

    heroDescription: isHindi
      ? "माँ बगलामुखी की उपासना, दस महाविद्याओं के दिव्य स्वरूप और पारंपरिक पूजा एवं हवन विधियों के बारे में जानें।"
      : "Discover the spiritual traditions of Maa Baglamukhi, the ten divine forms of Dasha Mahavidya and traditional pooja and havan practices.",

    explore: isHindi ? "पूजा एवं हवन जानें" : "Explore Pooja & Havan",
    booking: isHindi ? "पूजा के लिए पूछताछ करें" : "Enquire for Pooja",

    aboutLabel: isHindi ? "हमारा परिचय" : "ABOUT MAA BAGLAMUKHI",

    aboutTitle: isHindi
      ? "माँ बगलामुखी की महिमा एवं उपासना"
      : "The Glory and Worship of Maa Baglamukhi",

    aboutDescription: isHindi
      ? "माँ बगलामुखी दस महाविद्याओं में आठवीं महाविद्या के रूप में पूजनीय हैं। उनकी उपासना भारतीय शाक्त परंपरा में विशेष स्थान रखती है।"
      : "Maa Baglamukhi is worshipped as the eighth of the Dasha Mahavidyas. Her worship holds a distinctive place in the Shakta traditions of Hindu spirituality.",

    readMore: isHindi ? "और जानें" : "Read More",
    poojaLabel: isHindi ? "पूजा एवं अनुष्ठान" : "POOJA & RITUALS",
    poojaTitle: isHindi ? "हमारी पूजा सेवाएँ" : "Our Pooja Services",

    poojaDescription: isHindi
      ? "पूजा, हवन, मंत्र जाप और विशेष धार्मिक अनुष्ठानों के बारे में जानकारी प्राप्त करें।"
      : "Explore information about pooja, havan, mantra jaap and traditional religious ceremonies.",

    learnMore: isHindi ? "विस्तार से जानें" : "Learn More",
    viewAll: isHindi ? "सभी पूजा देखें" : "View All Pooja",
    bookNow: isHindi ? "अभी पूछताछ करें" : "Enquire Now",
  };

  /* ---------------- POOJA CARDS ---------------- */

  const poojaCards = [
    {
      icon: Flower2,
      title: isHindi ? "माँ बगलामुखी पूजा" : "Maa Baglamukhi Pooja",
      description: isHindi
        ? "माँ बगलामुखी की आराधना, संकल्प और पारंपरिक पूजा विधियों की विस्तृत जानकारी प्राप्त करें।"
        : "Learn about traditional worship practices, sankalp and the spiritual significance of Maa Baglamukhi.",
      points: isHindi
        ? ["पूजा विधि एवं सामग्री", "संकल्प की जानकारी", "आयोजन संबंधी चर्चा"]
        : ["Pooja procedure and materials", "Sankalp information", "Ceremony arrangements"],
    },
    {
      icon: Flame,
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
      title: isHindi ? "विशेष अनुष्ठान" : "Special Anushthan",
      description: isHindi
        ? "विशेष धार्मिक अवसरों और व्यक्तिगत संकल्प के अनुसार अनुष्ठान की जानकारी प्राप्त करें।"
        : "Explore traditional religious observances for special occasions and personal sankalp.",
      points: isHindi
        ? ["अनुष्ठान की जानकारी", "अवधि एवं प्रक्रिया", "विशेष आवश्यकताएँ"]
        : ["Anushthan information", "Duration and procedure", "Personal requirements"],
    },
    {
      icon: BookOpen,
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
      title: isHindi ? "नवग्रह शांति पूजा" : "Navgraha Shanti Pooja",
      description: isHindi
        ? "नवग्रह शांति से जुड़ी पारंपरिक पूजा पद्धति और धार्मिक महत्व जानें।"
        : "Learn about traditional Navgraha Shanti worship practices and their religious significance.",
      points: isHindi
        ? ["पारंपरिक पूजा विधि", "संकल्प संबंधी जानकारी", "पूजा आयोजन"]
        : ["Traditional worship", "Sankalp information", "Ceremony arrangements"],
    },
  ];

  /* ---------------- FEATURES ---------------- */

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

  /* ---------------- MAHAVIDYAS ---------------- */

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

  /* ---------------- PROCESS ---------------- */

  const steps = [
    {
      icon: BookOpen,
      title: isHindi ? "जानकारी प्राप्त करें" : "Explore Information",
      description: isHindi
        ? "पूजा, हवन और अनुष्ठान के बारे में उपलब्ध जानकारी पढ़ें।"
        : "Read about the listed pooja, havan and traditional ceremonies.",
    },
    {
      icon: CalendarDays,
      title: isHindi ? "पूछताछ साझा करें" : "Submit Your Enquiry",
      description: isHindi
        ? "अपना नाम, संपर्क विवरण और पूजा संबंधी आवश्यकता साझा करें।"
        : "Share your name, contact details and pooja requirements.",
    },
    {
      icon: MessageCircle,
      title: isHindi ? "व्यवस्था पर चर्चा करें" : "Discuss Arrangements",
      description: isHindi
        ? "तिथि, उपलब्धता और आयोजन संबंधी जानकारी प्राप्त करें।"
        : "Discuss availability, preferred dates and other arrangements.",
    },
  ];

  /* ---------------- INFORMATION ---------------- */

  const informationItems = [
    {
      icon: CalendarDays,
      title: isHindi ? "तिथि और समय" : "Date & Timing",
      text: isHindi
        ? "पूछताछ करते समय अपनी पसंदीदा तिथि और समय बताएं। उपलब्धता, आयोजन की परिस्थितियों और आवश्यक व्यवस्थाओं के अनुसार आगे की जानकारी साझा की जाएगी।"
        : "Mention your preferred date and timing. Further details can be discussed based on availability, ceremony requirements and arrangements.",
    },
    {
      icon: ScrollText,
      title: isHindi ? "पूजा का प्रकार" : "Type of Ceremony",
      text: isHindi
        ? "पूजा, हवन, मंत्र जाप या विशेष अनुष्ठान में से अपनी आवश्यकता बताएं। इससे संबंधित पूजा विधि और आवश्यक व्यवस्थाओं की जानकारी देने में सहायता मिलेगी।"
        : "Clearly mention whether you are enquiring about pooja, havan, mantra jaap or anushthan. This helps in discussing the relevant procedure and arrangements.",
    },
    {
      icon: Users,
      title: isHindi ? "व्यक्तिगत आवश्यकताएँ" : "Personal Requirements",
      text: isHindi
        ? "किसी विशेष अवसर या परिवार के संकल्प के लिए पूजा है, तो उसकी जानकारी साझा करें। इससे आपकी आवश्यकता को समझकर संबंधित विषय पर चर्चा की जा सकती है।"
        : "If the ceremony is for a particular occasion or family sankalp, share those details so the requirements can be understood and discussed.",
    },
    {
      icon: MessageCircle,
      title: isHindi ? "पहले जानकारी प्राप्त करें" : "Ask Before You Confirm",
      text: isHindi
        ? "पूजा की प्रक्रिया, आवश्यक सामग्री, अवधि, पंडित जी की व्यवस्था और आयोजन से संबंधित विषयों पर पहले जानकारी प्राप्त करें।"
        : "Discuss the procedure, required materials, duration, priest arrangements and other ceremony details before confirming.",
    },
  ];

  /* ---------------- FAQ ---------------- */

  const faqs = [
    {
      question: isHindi
        ? "माँ बगलामुखी पूजा के लिए पूछताछ कैसे करें?"
        : "How can I enquire about Maa Baglamukhi Pooja?",

      answer: isHindi
        ? "माँ बगलामुखी पूजा के लिए पूछताछ करना बहुत आसान है। आप वेबसाइट के बुकिंग पेज पर जाकर अपना पूरा नाम, मोबाइल नंबर, पूजा का प्रकार, पसंदीदा तिथि और अपनी आवश्यकताओं से संबंधित जानकारी भर सकते हैं। यदि आप किसी विशेष पूजा, हवन, मंत्र जाप या अनुष्ठान के लिए जानकारी चाहते हैं, तो उसका उल्लेख भी फॉर्म में कर सकते हैं। फॉर्म सबमिट करने के बाद आपकी दी गई जानकारी के आधार पर आगे की बातचीत की जा सकती है। इस दौरान पूजा की पारंपरिक विधि, आवश्यक सामग्री, आयोजन की प्रक्रिया और अन्य संबंधित व्यवस्थाओं के बारे में जानकारी प्राप्त कर सकते हैं।"
        : "Enquiring about Maa Baglamukhi Pooja is simple. Visit the booking page on our website and provide your full name, mobile number, preferred pooja, desired date and other relevant requirements. If you are interested in a particular pooja, havan, mantra jaap or special ritual, you can mention that in the form as well. After submitting your enquiry, further communication can take place based on the details you provide. You can discuss the traditional procedure, required materials, ceremony arrangements and other relevant information.",

    },
    {
      question: isHindi
        ? "क्या पूजा और हवन दोनों के लिए पूछताछ कर सकते हैं?"
        : "Can I enquire about both pooja and havan?",

      answer: isHindi
        ? "हाँ, आप माँ बगलामुखी पूजा और हवन दोनों के लिए पूछताछ कर सकते हैं। इसके अलावा मंत्र जाप, विशेष अनुष्ठान, धार्मिक पाठ और अन्य संबंधित पूजा व्यवस्थाओं के बारे में भी जानकारी प्राप्त कर सकते हैं। प्रत्येक पूजा और अनुष्ठान की विधि, अवधि तथा आवश्यक सामग्री अलग-अलग हो सकती है। आप अपनी आवश्यकता और उद्देश्य के अनुसार जानकारी साझा कर सकते हैं। संबंधित पूजा के स्वरूप, संकल्प, मंत्रोच्चार, सामग्री और आयोजन की व्यवस्था पर विस्तार से चर्चा की जा सकती है।"
        : "Yes, you can enquire about both Maa Baglamukhi Pooja and Havan. You can also request information about mantra jaap, special religious rituals, sacred recitations and other related ceremonies. The procedure, duration and required materials may vary depending on the type of ritual. You can share your requirements and purpose so that the relevant ceremony, sankalp, mantra recitation, materials and arrangements can be discussed in greater detail.",

    },
    {
      question: isHindi
        ? "पूजा के लिए कौन-सी जानकारी देनी होगी?"
        : "What details should I provide for the pooja?",

      answer: isHindi
        ? "पूजा के संबंध में सही जानकारी प्राप्त करने और आवश्यक व्यवस्था पर चर्चा करने के लिए आपको कुछ सामान्य विवरण साझा करने होंगे। इनमें आपका पूरा नाम, संपर्क मोबाइल नंबर, पूजा या हवन का प्रकार, पूजा की पसंदीदा तिथि और आपकी कोई विशेष आवश्यकता शामिल हो सकती है। यदि आप किसी विशेष अनुष्ठान, मंत्र जाप या अन्य धार्मिक कार्यक्रम के लिए पूछताछ कर रहे हैं, तो उसका विवरण भी दे सकते हैं। आप आयोजन से संबंधित अन्य जानकारी जैसे पूजा का अवसर, परिवार का संकल्प और आवश्यक व्यवस्थाएँ भी साझा कर सकते हैं। इससे आपकी आवश्यकता को बेहतर तरीके से समझने और उचित जानकारी प्रदान करने में सहायता मिलेगी।"
        : "To receive relevant information and discuss the required arrangements, you may need to share a few basic details. These include your full name, contact mobile number, preferred pooja or havan, desired date and any special requirements. If you are enquiring about a specific ritual, mantra jaap or other religious ceremony, you can mention those details as well. You may also share the occasion, family sankalp and any additional arrangements you have in mind. This helps in understanding your requirements and providing more relevant information.",

    },
    {
      question: isHindi
        ? "क्या पूजा की निश्चित कीमत वेबसाइट पर दी गई है?"
        : "Are fixed pooja prices listed on the website?",

      answer: isHindi
        ? "पूजा और धार्मिक अनुष्ठानों की कीमत उनकी प्रकृति, अवधि, आवश्यक सामग्री, पंडित जी की व्यवस्था और अन्य संबंधित आवश्यकताओं के आधार पर अलग-अलग हो सकती है। इसी कारण सभी पूजा और हवन के लिए एक निश्चित कीमत निर्धारित नहीं की गई है। आप बुकिंग फॉर्म के माध्यम से अपनी पसंद की पूजा और आवश्यकताओं की जानकारी साझा कर सकते हैं। इसके बाद संबंधित पूजा की व्यवस्था, उपलब्ध विकल्पों और लागू शुल्क के बारे में विस्तार से जानकारी प्राप्त कर सकते हैं। किसी भी आयोजन को अंतिम रूप देने से पहले सभी संबंधित विवरणों और शुल्क पर चर्चा करना उचित रहेगा।"
        : "The cost of a pooja or religious ceremony may vary depending on its nature, duration, required materials, priest arrangements and other specific requirements. Therefore, a single fixed price may not apply to every pooja or havan. You can submit an enquiry through the booking form with details of your preferred ceremony and requirements. Further information about the arrangements, available options and applicable charges can then be discussed with you. It is advisable to review the relevant details and charges before finalising any ceremony.",

    },
    {
      question: isHindi
        ? "क्या मैं अपनी पसंद की तिथि बता सकता हूँ?"
        : "Can I request a preferred date for the pooja?",

      answer: isHindi
        ? "हाँ, आप माँ बगलामुखी पूजा, हवन या अन्य धार्मिक अनुष्ठान के लिए अपनी पसंद की तिथि बता सकते हैं। बुकिंग फॉर्म में तिथि के साथ अपनी अन्य आवश्यकताओं का भी उल्लेख कर सकते हैं। यदि आप किसी विशेष शुभ अवसर, त्योहार या निर्धारित मुहूर्त पर पूजा करवाना चाहते हैं, तो उसकी जानकारी भी साझा कर सकते हैं। आपकी बताई गई तिथि के अनुसार उपलब्धता और पूजा की व्यवस्था पर चर्चा की जाएगी। कृपया ध्यान दें कि केवल पूछताछ करने से तिथि की बुकिंग स्वतः सुनिश्चित नहीं होती है। अंतिम पुष्टि अलग से की जाएगी।"
        : "Yes, you can mention your preferred date for Maa Baglamukhi Pooja, havan or any other religious ceremony. You can include your desired date and additional requirements in the booking form. If you wish to organise the ceremony on a particular auspicious occasion, festival or muhurat, you can mention that as well. Availability and arrangements will be discussed based on your requested date. Please note that submitting an enquiry does not automatically confirm the booking. Final confirmation will be communicated separately.",
    },
  ];

  return (
    <div className="relative isolate min-h-screen overflow-x-hidden bg-[#100904] text-[#f3e4ca]">

      {/* Slow, subtle rotating Maa Baglamukhi background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="divine-bg-rotate absolute inset-[-18%]">
          <img
            src="/images/baglamukhi.jpg"
            alt=""
            className="h-full w-full object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 bg-[#100904]/85" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(214,173,98,0.09)_0%,rgba(16,9,4,0.35)_55%,rgba(16,9,4,0.78)_100%)]" />
      </div>

      <style jsx global>{`
        .divine-bg-rotate {
          transform-origin: center center;
          animation: divineSlowRotate 110s linear infinite;
          will-change: transform;
        }
        .divine-bg-rotate img {
          opacity: 0.24;
          filter: brightness(0.62) saturate(0.78);
        }
        @keyframes divineSlowRotate {
          0% { transform: rotate(0deg) scale(1.05); }
          50% { transform: rotate(180deg) scale(1.14); }
          100% { transform: rotate(360deg) scale(1.05); }
        }
        @media (prefers-reduced-motion: reduce) {
          .divine-bg-rotate { animation: none; }
        }
      `}</style>

      <div className="relative z-10">
        <Header />

        <main>

        {/* HERO SECTION */}

        <section className="relative isolate flex min-h-[600px] items-center overflow-hidden border-b border-[#d6ad62]/20 sm:min-h-[660px]">

          <div className="absolute inset-0 -z-30">
            <img
              src="/images/baglamukhi.jpg"
              alt="Maa Baglamukhi"
              fetchPriority="high"
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div className="absolute inset-0 -z-20 bg-[#100904]/60" />

          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#100904]/95 via-[#100904]/80 to-[#100904]/35" />

          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#100904] via-transparent to-[#100904]/20" />

          <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:px-10">

            <Reveal>
              <div className="max-w-4xl text-center lg:text-left">

                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d6ad62]/40 bg-[#100904]/65 px-4 py-2 backdrop-blur-xl">

                  <Sparkles size={15} className="text-[#e6c27d]" />

                  <span className="text-[10px] font-semibold tracking-[0.13em] text-[#f0d18e] sm:text-xs">
                    {text.announcement}
                  </span>

                </div>

                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#e6c27d] sm:text-sm">
                  {isHindi
                    ? "श्री पीताम्बरा धाम में आपका स्वागत है"
                    : "WELCOME TO SHRI PITAMBARA DHAM"}
                </p>

                <h1 className="font-[var(--font-playfair)] text-4xl font-bold leading-[1.2] text-[#fff3df] sm:text-5xl md:text-6xl lg:text-7xl">
                  {text.heroTitle}
                </h1>

                <div className="mt-6 flex items-center justify-center gap-3 lg:justify-start">
                  <span className="h-px w-12 bg-[#d6ad62]" />
                  <Flower2 size={20} className="text-[#e6c27d]" />
                  <span className="h-px w-12 bg-[#d6ad62]" />
                </div>

                <p className="mx-auto mt-6 max-w-3xl text-sm leading-8 text-[#f0e1c9]/95 sm:text-base lg:mx-0">
                  {text.heroDescription}
                </p>

                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">

                  <Link
                    href="/pooja-havan"
                    className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#d6ad62] to-[#f0d18e] px-8 py-3.5 text-sm font-bold text-[#21170f] shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-[#d6ad62]/30"
                  >
                    {text.explore}
                    <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </Link>

                  <Link
                    href="/booking"
                    className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[#e6c27d]/60 bg-[#100904]/55 px-8 py-3.5 text-sm font-semibold text-[#f0d18e] backdrop-blur-md transition hover:bg-[#d6ad62]/15"
                  >
                    {text.booking}
                    <ArrowRight size={18} />
                  </Link>

                </div>

                <div className="mt-10 grid max-w-2xl grid-cols-3 border-t border-[#d6ad62]/30 pt-6">

                  {[
                    {
                      symbol: "ॐ",
                      label: isHindi ? "पवित्र परंपरा" : "Sacred Tradition",
                    },
                    {
                      symbol: "माँ",
                      label: isHindi ? "दिव्य कृपा" : "Divine Grace",
                    },
                    {
                      symbol: "पूजा",
                      label: isHindi ? "वैदिक अनुष्ठान" : "Vedic Rituals",
                    },
                  ].map((item, index) => (
                    <div
                      key={item.label}
                      className={`text-center ${
                        index === 1
                          ? "border-x border-[#d6ad62]/20"
                          : ""
                      }`}
                    >
                      <p className="font-[var(--font-playfair)] text-3xl text-[#f0d18e] sm:text-4xl">
                        {item.symbol}
                      </p>
                      <p className="mt-2 text-[10px] text-[#f0e1c9]/80 sm:text-xs">
                        {item.label}
                      </p>
                    </div>
                  ))}

                </div>

              </div>
            </Reveal>

          </div>
        </section>

        {/* INTRO STRIP */}

        <section className="relative z-10 mx-auto -mt-1 max-w-7xl px-5 sm:px-8">

          <Reveal>

            <div className="grid overflow-hidden rounded-2xl border border-[#d6ad62]/20 bg-gradient-to-r from-[#21170f] via-[#2a1c10] to-[#21170f] shadow-xl sm:grid-cols-3">

              {[
                {
                  icon: Flower2,
                  title: isHindi ? "माँ बगलामुखी" : "Maa Baglamukhi",
                  subtitle: isHindi
                    ? "दस महाविद्याओं में से एक"
                    : "One of the Dasha Mahavidyas",
                },
                {
                  icon: Flame,
                  title: isHindi ? "पूजा एवं हवन" : "Pooja & Havan",
                  subtitle: isHindi
                    ? "पारंपरिक वैदिक अनुष्ठान"
                    : "Traditional Vedic Rituals",
                },
                {
                  icon: Heart,
                  title: isHindi ? "श्रद्धा एवं भक्ति" : "Faith & Devotion",
                  subtitle: isHindi
                    ? "आध्यात्मिक चिंतन का मार्ग"
                    : "A Path of Spiritual Reflection",
                },
              ].map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className={`flex items-center gap-4 px-5 py-6 sm:px-6 ${
                      index !== 2
                        ? "border-b border-[#d6ad62]/15 sm:border-b-0 sm:border-r"
                        : ""
                    }`}
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#d6ad62]/25 bg-[#d6ad62]/10">
                      <Icon size={23} className="text-[#e6c27d]" />
                    </div>

                    <div>
                      <h3 className="font-[var(--font-playfair)] text-base font-bold text-[#f3e4ca]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#a99a83]">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}

            </div>

          </Reveal>
        </section>

        {/* ABOUT SECTION */}

        <section className="py-20 sm:py-24">

          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">

            <Reveal>

              <div className="relative mx-auto w-full max-w-xl">

                <div className="absolute -inset-2 rounded-[2rem] border border-[#d6ad62]/20" />

                <div className="relative overflow-hidden rounded-[1.5rem] border border-[#d6ad62]/30">

                  <img
                    src="/images/baglamukhi.jpg"
                    alt="Maa Baglamukhi"
                    loading="lazy"
                    className="h-[350px] w-full object-cover object-center transition duration-700 hover:scale-105 sm:h-[470px]"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#100904]/95 via-transparent to-[#100904]/10" />

                  <div className="absolute bottom-0 left-0 p-7 sm:p-9">
                    <p className="font-[var(--font-playfair)] text-3xl font-bold text-[#f0d18e]">
                      माँ बगलामुखी
                    </p>
                    <p className="mt-2 text-[10px] tracking-[0.25em] text-[#f3e4ca]/80">
                      PITAMBARA DHAM
                    </p>
                  </div>

                </div>

                <div className="absolute -bottom-5 -right-3 flex h-16 w-16 items-center justify-center rounded-full border border-[#d6ad62]/40 bg-[#21170f] shadow-xl sm:-right-5 sm:h-20 sm:w-20">
                  <Flower2 size={32} className="text-[#e6c27d]" />
                </div>

              </div>

            </Reveal>

            <Reveal delay={150}>

              <div>

                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#d6ad62]">
                  {text.aboutLabel}
                </p>

                <h2 className="font-[var(--font-playfair)] text-3xl leading-tight text-[#f3e4ca] sm:text-4xl">
                  {text.aboutTitle}
                </h2>

                <div className="my-6 flex items-center gap-3">
                  <span className="h-px w-10 bg-[#d6ad62]" />
                  <Flower2 size={17} className="text-[#e6c27d]" />
                  <span className="h-px w-10 bg-[#d6ad62]/40" />
                </div>

                <p className="text-sm leading-8 text-[#b9a88f] sm:text-base">
                  {text.aboutDescription}
                </p>

                <div className="mt-5 space-y-4 text-sm leading-7 text-[#b9a88f]">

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

                <div className="mt-7 grid gap-3 sm:grid-cols-2">

                  {[
                    {
                      icon: Flower2,
                      title: isHindi ? "दिव्य स्वरूप" : "Divine Form",
                      description: isHindi
                        ? "दस महाविद्याओं में आठवीं महाविद्या।"
                        : "The eighth form among the Dasha Mahavidyas.",
                    },
                    {
                      icon: Flame,
                      title: isHindi ? "उपासना परंपरा" : "Worship Traditions",
                      description: isHindi
                        ? "पूजा, हवन और मंत्र जाप की परंपराएँ।"
                        : "Traditions of pooja, havan and mantra jaap.",
                    },
                  ].map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.title}
                        className="rounded-2xl border border-[#d6ad62]/20 bg-[#21170f] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#d6ad62]/50"
                      >
                        <Icon size={22} className="text-[#d6ad62]" />

                        <h3 className="mt-3 text-sm font-bold text-[#f3e4ca]">
                          {item.title}
                        </h3>

                        <p className="mt-2 text-xs leading-6 text-[#a99a83]">
                          {item.description}
                        </p>
                      </div>
                    );
                  })}

                </div>

                <Link
                  href="/about"
                  className="mt-7 inline-flex min-h-11 items-center gap-3 rounded-full border border-[#d6ad62]/40 px-6 py-3 text-sm font-semibold text-[#e6c27d] transition hover:bg-[#d6ad62]/10"
                >
                  {text.readMore}
                  <ArrowRight size={17} />
                </Link>

              </div>

            </Reveal>

          </div>
        </section>

        {/* SPIRITUAL SIGNIFICANCE */}

        <section className="border-y border-[#d6ad62]/15 bg-[#17110d] py-20 sm:py-24">

          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

            <Reveal>
              <SectionHeading
                eyebrow={isHindi ? "आध्यात्मिक महत्व" : "SPIRITUAL SIGNIFICANCE"}
                title={
                  isHindi
                    ? "माँ बगलामुखी की उपासना का महत्व"
                    : "The Spiritual Significance of Maa Baglamukhi"
                }
                description={
                  isHindi
                    ? "माँ बगलामुखी की उपासना भारतीय शाक्त परंपरा, साधना और आध्यात्मिक अनुशासन से जुड़ी हुई है।"
                    : "The worship of Maa Baglamukhi is rooted in Shakta traditions, spiritual practice and the discipline of devotion."
                }
                centered
              />
            </Reveal>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

              {[
                {
                  icon: ShieldCheck,
                  title: isHindi ? "स्तंभन शक्ति" : "Stambhana Shakti",
                  description: isHindi
                    ? "परंपरागत मान्यताओं में माँ बगलामुखी की शक्ति को नकारात्मक प्रभावों को रोकने से जोड़ा जाता है।"
                    : "Traditional beliefs associate her power with restraining harmful influences and disruptive activities.",
                },
                {
                  icon: MessageCircle,
                  title: isHindi ? "वाणी पर संयम" : "Restraint of Speech",
                  description: isHindi
                    ? "उनकी उपासना वाणी, विचार और व्यवहार में संयम एवं विवेक के महत्व का स्मरण कराती है।"
                    : "Her worship reminds devotees of the importance of restraint, awareness and discernment in speech and conduct.",
                },
                {
                  icon: Heart,
                  title: isHindi ? "आंतरिक स्थिरता" : "Inner Steadiness",
                  description: isHindi
                    ? "भक्ति और साधना मन को स्थिर रखने तथा आत्मचिंतन करने की प्रेरणा देती है।"
                    : "Devotional practice encourages reflection, steadiness of mind and inner discipline.",
                },
                {
                  icon: Sun,
                  title: isHindi ? "आध्यात्मिक अनुशासन" : "Spiritual Discipline",
                  description: isHindi
                    ? "पूजा, मंत्र जाप और नियमित साधना श्रद्धा, धैर्य और अनुशासन का महत्व दर्शाते हैं।"
                    : "Pooja, mantra recitation and regular practice reflect the values of faith, patience and discipline.",
                },
              ].map((item, index) => {
                const Icon = item.icon;

                return (
                  <Reveal key={item.title} delay={index * 100}>

                    <div className="group h-full rounded-2xl border border-[#d6ad62]/15 bg-gradient-to-b from-[#24190f] to-[#17110d] p-6 transition duration-300 hover:-translate-y-2 hover:border-[#d6ad62]/50 hover:shadow-xl hover:shadow-[#d6ad62]/5">

                      <div className="flex h-13 w-13 items-center justify-center rounded-xl border border-[#d6ad62]/25 bg-[#d6ad62]/10">
                        <Icon size={24} className="text-[#e6c27d]" />
                      </div>

                      <h3 className="mt-5 font-[var(--font-playfair)] text-lg font-bold text-[#f3e4ca]">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-[#a99a83]">
                        {item.description}
                      </p>

                    </div>

                  </Reveal>
                );
              })}

            </div>

            <Reveal delay={150}>

              <div className="mt-7 rounded-2xl border border-[#d6ad62]/20 bg-[#21170f]/80 p-6 sm:p-8">

                <div className="flex items-start gap-4">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#d6ad62]/10">
                    <BookOpen size={23} className="text-[#d6ad62]" />
                  </div>

                  <div>
                    <h3 className="font-[var(--font-playfair)] text-lg font-bold text-[#f0d18e]">
                      {isHindi
                        ? "भक्ति और साधना का संदेश"
                        : "The Message of Devotion and Practice"}
                    </h3>

                    <p className="mt-3 text-sm leading-8 text-[#b9a88f]">
                      {isHindi
                        ? "माँ बगलामुखी की आराधना आत्मसंयम, धैर्य, विवेक और मन की एकाग्रता जैसे आध्यात्मिक मूल्यों की याद दिलाती है। पूजा और साधना को श्रद्धा, उचित मार्गदर्शन और पारंपरिक विधि के साथ करना महत्वपूर्ण माना जाता है।"
                        : "Worship of Maa Baglamukhi reminds devotees of spiritual values such as self-restraint, patience, discernment and concentration. Pooja and spiritual practice are traditionally approached with faith, appropriate guidance and respect for established customs."}
                    </p>
                  </div>

                </div>

              </div>

            </Reveal>

          </div>
        </section>

        {/* FEATURES */}

        <section className="py-20 sm:py-24">

          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

            <Reveal>
              <SectionHeading
                eyebrow={isHindi ? "हमारा परिचय" : "OUR SPIRITUAL SPACE"}
                title={
                  isHindi
                    ? "भक्ति, परंपरा और आध्यात्मिक ज्ञान"
                    : "A Space for Faith, Tradition & Spiritual Knowledge"
                }
                description={
                  isHindi
                    ? "माँ बगलामुखी की उपासना, पूजा विधियों और आध्यात्मिक परंपराओं के बारे में जानें।"
                    : "Explore the traditions, rituals and spiritual significance associated with Maa Baglamukhi."
                }
                centered
              />
            </Reveal>

            <div className="mt-12 grid gap-5 md:grid-cols-3">

              {features.map((item, index) => {
                const Icon = item.icon;

                return (
                  <Reveal key={item.title} delay={index * 120}>

                    <div className="group h-full rounded-2xl border border-[#d6ad62]/15 bg-gradient-to-b from-[#24190f] to-[#17110d] p-7 transition duration-300 hover:-translate-y-2 hover:border-[#d6ad62]/45">

                      <div className="flex items-center justify-between">

                        <div className="flex h-13 w-13 items-center justify-center rounded-xl border border-[#d6ad62]/25 bg-[#d6ad62]/10">
                          <Icon size={25} className="text-[#e6c27d]" />
                        </div>

                        <span className="font-[var(--font-playfair)] text-4xl text-[#d6ad62]/25">
                          0{index + 1}
                        </span>

                      </div>

                      <h3 className="mt-6 font-[var(--font-playfair)] text-xl font-bold text-[#f3e4ca]">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-[#a99a83]">
                        {item.description}
                      </p>

                    </div>

                  </Reveal>
                );
              })}

            </div>

          </div>
        </section>

        {/* DASHA MAHAVIDYA */}

        <section className="border-y border-[#d6ad62]/15 bg-[#17110d] py-20 sm:py-24">

          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

            <Reveal>
              <SectionHeading
                eyebrow={isHindi ? "दिव्य स्वरूप" : "DIVINE FORMS"}
                title={
                  isHindi
                    ? "दस महाविद्याओं का परिचय"
                    : "Discover the Dasha Mahavidya"
                }
                description={
                  isHindi
                    ? "दस महाविद्याएँ देवी के दस दिव्य स्वरूपों का प्रतिनिधित्व करती हैं। प्रत्येक स्वरूप का अपना आध्यात्मिक महत्व और उपासना परंपरा है।"
                    : "The Dasha Mahavidyas represent ten divine forms of the Goddess. Each form has its own spiritual significance, symbolism and traditions of worship."
                }
                centered
              />
            </Reveal>

            <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">

              {mahavidyas.map((item, index) => (

                <Reveal key={item.english} delay={(index % 5) * 80}>

                  <Link
                    href="/dashamahavidya"
                    className="group block h-full overflow-hidden rounded-2xl border border-[#d6ad62]/20 bg-[#21170f] transition duration-500 hover:-translate-y-2 hover:border-[#d6ad62]/55 hover:shadow-xl hover:shadow-[#d6ad62]/10"
                  >

                    <div className="relative overflow-hidden">

                      <img
                        src={item.image}
                        alt={item.english}
                        loading="lazy"
                        className="h-40 w-full object-cover object-center transition duration-700 group-hover:scale-110 sm:h-48 lg:h-52"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-[#100904] via-[#100904]/10 to-transparent" />

                      <span className="absolute left-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border border-[#d6ad62]/40 bg-[#100904]/80 text-[10px] font-bold text-[#f0d18e]">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <div className="absolute bottom-0 left-0 right-0 p-3">
                        <h3 className="font-[var(--font-playfair)] text-sm font-bold text-[#f0d18e] sm:text-base">
                          {isHindi ? item.name : item.english}
                        </h3>
                      </div>

                    </div>

                    <div className="p-4">

                      <p className="text-[11px] leading-6 text-[#a99a83] sm:text-xs">
                        {item.description}
                      </p>

                      <div className="mt-4 flex items-center justify-between border-t border-[#d6ad62]/10 pt-3">

                        <span className="text-[9px] font-semibold tracking-wider text-[#d6ad62] sm:text-[10px]">
                          {isHindi ? "और जानें" : "LEARN MORE"}
                        </span>

                        <ArrowUpRight
                          size={16}
                          className="text-[#d6ad62] transition group-hover:-translate-y-1 group-hover:translate-x-1"
                        />

                      </div>

                    </div>

                  </Link>

                </Reveal>

              ))}

            </div>

            <Reveal delay={150}>

              <div className="mt-10 text-center">

                <Link
                  href="/dashamahavidya"
                  className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#d6ad62] to-[#f0d18e] px-8 py-3 text-sm font-bold text-[#21170f] transition hover:-translate-y-1"
                >
                  {isHindi
                    ? "दस महाविद्याओं के बारे में विस्तार से जानें"
                    : "Explore All Ten Forms in Detail"}
                  <ArrowUpRight size={18} />
                </Link>

              </div>

            </Reveal>

          </div>
        </section>

        {/* POOJA INTRODUCTION */}

        <section className="py-20 sm:py-24">

          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">

            <Reveal>

              <div>

                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#d6ad62]">
                  {isHindi ? "पूजा एवं अनुष्ठान" : "POOJA & RITUALS"}
                </p>

                <h2 className="font-[var(--font-playfair)] text-3xl leading-tight text-[#f3e4ca] sm:text-4xl">
                  {isHindi
                    ? "श्रद्धा और पारंपरिक विधि से पूजा-अर्चना"
                    : "Pooja & Worship with Faith and Tradition"}
                </h2>

                <div className="my-6 flex items-center gap-3">
                  <span className="h-px w-10 bg-[#d6ad62]" />
                  <Flower2 size={17} className="text-[#e6c27d]" />
                  <span className="h-px w-10 bg-[#d6ad62]/40" />
                </div>

                <p className="text-sm leading-8 text-[#b9a88f] sm:text-base">
                  {isHindi
                    ? "हिंदू धार्मिक परंपरा में पूजा और हवन का विशेष महत्व है। पूजा के माध्यम से भक्त अपने आराध्य के प्रति श्रद्धा व्यक्त करते हैं, जबकि हवन वैदिक अग्नि अनुष्ठान और मंत्रोच्चार से जुड़ी पवित्र परंपरा है।"
                    : "Pooja and havan hold an important place in Hindu religious traditions. Through pooja, devotees express their reverence towards the Divine, while havan is a sacred Vedic fire ritual associated with offerings and mantra recitation."}
                </p>

                <p className="mt-4 text-sm leading-8 text-[#b9a88f] sm:text-base">
                  {isHindi
                    ? "माँ बगलामुखी की उपासना में संकल्प, मंत्र जाप, पूजा सामग्री, आहुति और पारंपरिक अनुष्ठान शामिल हो सकते हैं। आयोजन की प्रक्रिया पूजा के प्रकार और परंपरा के अनुसार तय की जाती है।"
                    : "Worship practices associated with Maa Baglamukhi may include sankalp, mantra recitation, worship materials, offerings and traditional observances. The procedure depends on the type of ceremony and the customs followed."}
                </p>

                <div className="mt-6 space-y-3">

                  {[
                    isHindi
                      ? "पूजा और हवन की प्रक्रिया की जानकारी"
                      : "Pooja and havan procedure information",
                    isHindi
                      ? "मंत्र जाप एवं संकल्प से संबंधित चर्चा"
                      : "Discussion about mantra jaap and sankalp",
                    isHindi
                      ? "तिथि और आयोजन की आवश्यकताओं पर बातचीत"
                      : "Discussion about dates and ceremony requirements",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="mt-1 shrink-0 text-[#d6ad62]" />
                      <p className="text-sm leading-6 text-[#d5c3a6]">
                        {item}
                      </p>
                    </div>
                  ))}

                </div>

                <Link
                  href="/pooja-havan"
                  className="mt-7 inline-flex min-h-11 items-center gap-3 rounded-full border border-[#d6ad62]/40 px-6 py-3 text-sm font-semibold text-[#e6c27d] transition hover:bg-[#d6ad62]/10"
                >
                  {isHindi ? "पूजा एवं हवन की जानकारी" : "Explore Pooja & Havan"}
                  <ArrowRight size={17} />
                </Link>

              </div>

            </Reveal>

            <Reveal delay={150}>

              <div className="relative">

                <div className="absolute -inset-2 rounded-[2rem] border border-[#d6ad62]/20" />

                <div className="relative overflow-hidden rounded-[1.5rem] border border-[#d6ad62]/30">

                  <img
                    src="/images/baglamukhi.jpg"
                    alt="Traditional worship of Maa Baglamukhi"
                    loading="lazy"
                    className="h-[350px] w-full object-cover object-center transition duration-700 hover:scale-105 sm:h-[470px]"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#100904]/95 via-[#100904]/10 to-transparent" />

                  <div className="absolute bottom-0 left-0 p-7 sm:p-9">

                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#d6ad62]/30 bg-[#100904]/60">
                      <Flame size={24} className="text-[#e6c27d]" />
                    </div>

                    <h3 className="font-[var(--font-playfair)] text-xl font-bold text-[#f0d18e] sm:text-2xl">
                      {isHindi ? "पूजा एवं हवन परंपरा" : "Pooja & Havan Traditions"}
                    </h3>

                    <p className="mt-2 max-w-md text-sm leading-7 text-[#f0e1c9]/80">
                      {isHindi
                        ? "श्रद्धा, मंत्रोच्चार और पारंपरिक विधियों से जुड़ी धार्मिक उपासना।"
                        : "Religious worship rooted in faith, mantra recitation and traditional practices."}
                    </p>

                  </div>

                </div>

              </div>

            </Reveal>

          </div>
        </section>

        {/* POOJA CARDS */}

        <section className="border-y border-[#d6ad62]/15 bg-[#17110d] py-20 sm:py-24">

          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

            <Reveal>
              <SectionHeading
                eyebrow={text.poojaLabel}
                title={text.poojaTitle}
                description={text.poojaDescription}
                centered
              />
            </Reveal>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

              {poojaCards.map((item, index) => {
                const Icon = item.icon;

                return (
                  <Reveal key={item.title} delay={(index % 3) * 100}>

                    <div className="group relative h-full overflow-hidden rounded-2xl border border-[#d6ad62]/20 bg-gradient-to-b from-[#21170f] to-[#17110d] p-6 transition duration-500 hover:-translate-y-2 hover:border-[#d6ad62]/50 hover:shadow-xl hover:shadow-[#d6ad62]/5 sm:p-7">

                      <span className="absolute right-5 top-3 font-[var(--font-playfair)] text-5xl text-[#d6ad62]/10">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <div className="flex h-13 w-13 items-center justify-center rounded-xl border border-[#d6ad62]/20 bg-[#d6ad62]/10">
                        <Icon size={25} className="text-[#e6c27d]" />
                      </div>

                      <h3 className="mt-6 font-[var(--font-playfair)] text-xl font-bold text-[#f3e4ca]">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-[#a99a83]">
                        {item.description}
                      </p>

                      <div className="mt-5 space-y-3 border-t border-[#d6ad62]/10 pt-5">

                        {item.points.map((point) => (
                          <div key={point} className="flex items-start gap-2.5">
                            <CircleCheck size={16} className="mt-0.5 shrink-0 text-[#d6ad62]" />
                            <p className="text-xs leading-6 text-[#c7b69a]">
                              {point}
                            </p>
                          </div>
                        ))}

                      </div>

                      <Link
                        href="/pooja-havan"
                        className="mt-6 inline-flex min-h-9 items-center gap-2 text-sm font-semibold text-[#d6ad62] transition hover:text-[#f0d18e]"
                      >
                        {text.learnMore}
                        <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                      </Link>

                    </div>

                  </Reveal>
                );
              })}

            </div>

            <Reveal delay={150}>
              <div className="mt-10 text-center">
                <Link
                  href="/pooja-havan"
                  className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[#d6ad62]/40 px-8 py-3 text-sm font-semibold text-[#e6c27d] transition hover:bg-[#d6ad62]/10"
                >
                  {text.viewAll}
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </Reveal>

          </div>
        </section>

        {/* PROCESS */}

        <section className="py-20 sm:py-24">

          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

            <Reveal>
              <SectionHeading
                eyebrow={isHindi ? "सरल प्रक्रिया" : "SIMPLE PROCESS"}
                title={
                  isHindi
                    ? "पूजा संबंधी पूछताछ कैसे करें?"
                    : "How to Make a Pooja Enquiry?"
                }
                description={
                  isHindi
                    ? "पूजा और हवन से जुड़ी जानकारी प्राप्त करने के लिए आसान प्रक्रिया।"
                    : "A simple way to enquire about pooja and havan arrangements."
                }
                centered
              />
            </Reveal>

            <div className="mt-12 grid gap-5 md:grid-cols-3">

              {steps.map((step, index) => {
                const Icon = step.icon;

                return (
                  <Reveal key={step.title} delay={index * 120}>

                    <div className="group relative h-full rounded-2xl border border-[#d6ad62]/20 bg-[#1b120b] p-7 transition duration-300 hover:-translate-y-2 hover:border-[#d6ad62]/45">

                      <div className="flex items-center justify-between">

                        <span className="font-[var(--font-playfair)] text-5xl text-[#d6ad62]/25">
                          0{index + 1}
                        </span>

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#d6ad62]/25 bg-[#d6ad62]/10">
                          <Icon size={23} className="text-[#d6ad62]" />
                        </div>

                      </div>

                      <h3 className="mt-6 font-[var(--font-playfair)] text-xl font-bold text-[#f3e4ca]">
                        {step.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-[#a99a83]">
                        {step.description}
                      </p>

                      {index !== 2 && (
                        <ChevronDown
                          size={18}
                          className="absolute -bottom-3 left-1/2 z-10 rotate-[-90deg] rounded-full border border-[#d6ad62]/30 bg-[#21170f] text-[#d6ad62] md:-right-3 md:bottom-auto md:left-auto md:top-1/2 md:-translate-y-1/2"
                        />
                      )}

                    </div>

                  </Reveal>
                );
              })}

            </div>

            <Reveal delay={150}>
              <div className="mt-10 text-center">
                <Link
                  href="/booking"
                  className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#d6ad62] to-[#f0d18e] px-8 py-3 text-sm font-bold text-[#21170f] transition hover:-translate-y-1"
                >
                  {isHindi ? "पूछताछ शुरू करें" : "Start Your Enquiry"}
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </Reveal>

          </div>
        </section>

        {/* HELPFUL INFORMATION */}

        <section className="border-y border-[#d6ad62]/15 bg-[#17110d] py-20 sm:py-24">

          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

            <Reveal>
              <SectionHeading
                eyebrow={isHindi ? "उपयोगी जानकारी" : "HELPFUL INFORMATION"}
                title={
                  isHindi
                    ? "पूजा से पहले जानने योग्य बातें"
                    : "Things to Know Before Your Pooja"
                }
                description={
                  isHindi
                    ? "पूजा संबंधी पूछताछ को आसान बनाने के लिए कुछ महत्वपूर्ण सुझाव।"
                    : "A few useful points to help you prepare for your pooja enquiry."
                }
                centered
              />
            </Reveal>

            <div className="mt-12 grid gap-5 md:grid-cols-2">

              {informationItems.map((item, index) => {
                const Icon = item.icon;

                return (
                  <Reveal key={item.title} delay={index * 100}>

                    <div className="flex h-full gap-4 rounded-2xl border border-[#d6ad62]/15 bg-[#21170f] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#d6ad62]/45 sm:p-7">

                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#d6ad62]/25 bg-[#d6ad62]/10">
                        <Icon size={22} className="text-[#d6ad62]" />
                      </div>

                      <div>
                        <h3 className="font-[var(--font-playfair)] text-lg font-bold text-[#f3e4ca]">
                          {item.title}
                        </h3>

                        <p className="mt-2 text-sm leading-7 text-[#a99a83]">
                          {item.text}
                        </p>
                      </div>

                    </div>

                  </Reveal>
                );
              })}

            </div>

          </div>
        </section>

        {/* DEVOTIONAL QUOTE */}

        <section className="px-5 py-20 sm:px-8">

          <Reveal>

            <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[1.8rem] border border-[#d6ad62]/25 bg-gradient-to-br from-[#2a1c10] via-[#1b120b] to-[#100904] px-6 py-16 text-center shadow-2xl sm:px-12">

              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#d6ad62]/10 blur-[100px]" />

              <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#d6ad62]/10 blur-[100px]" />

              <div className="relative mx-auto max-w-3xl">

                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#d6ad62]/30 bg-[#d6ad62]/10">
                  <Quote size={28} className="text-[#e6c27d]" />
                </div>

                <p className="mt-7 font-[var(--font-playfair)] text-xl leading-relaxed text-[#f0d18e] sm:text-2xl md:text-3xl">
                  {isHindi
                    ? "श्रद्धा, भक्ति और माँ के चरणों में समर्पण ही आध्यात्मिक यात्रा का आधार है।"
                    : "Faith, devotion and surrender at the feet of the Divine form the foundation of a spiritual journey."}
                </p>

                <div className="mx-auto mt-7 flex items-center justify-center gap-3">
                  <span className="h-px w-10 bg-[#d6ad62]/50" />
                  <Flower2 size={18} className="text-[#d6ad62]" />
                  <span className="h-px w-10 bg-[#d6ad62]/50" />
                </div>

                <p className="mt-4 text-xs tracking-[0.25em] text-[#a99a83]">
                  {isHindi ? "जय माँ बगलामुखी" : "JAI MAA BAGLAMUKHI"}
                </p>

              </div>

            </div>

          </Reveal>
        </section>

        {/* FAQ SECTION */}

        <section className="border-y border-[#d6ad62]/15 bg-[#17110d] py-20 sm:py-24">

          <div className="mx-auto max-w-5xl px-5 sm:px-8">

            <Reveal>
              <SectionHeading
                eyebrow={isHindi ? "सामान्य प्रश्न" : "FREQUENTLY ASKED QUESTIONS"}
                title={
                  isHindi
                    ? "आपके प्रश्नों के उत्तर"
                    : "Frequently Asked Questions"
                }
                description={
                  isHindi
                    ? "पूजा, हवन और बुकिंग पूछताछ से संबंधित महत्वपूर्ण जानकारी।"
                    : "Find detailed answers about pooja, havan and booking enquiries."
                }
                centered
              />
            </Reveal>

            <div className="mt-12 space-y-4">

              {faqs.map((faq, index) => {

                const isOpen = activeFaq === index;

                return (
                  <Reveal key={faq.question} delay={index * 70}>

                    <div
                      className={`group overflow-hidden rounded-2xl border transition-all duration-500 ${
                        isOpen
                          ? "border-[#d6ad62]/55 bg-gradient-to-br from-[#2a1c10] to-[#21170f] shadow-lg shadow-[#d6ad62]/5"
                          : "border-[#d6ad62]/20 bg-[#21170f] hover:border-[#d6ad62]/40"
                      }`}
                    >

                      <button
                        type="button"
                        onClick={() =>
                          setActiveFaq(isOpen ? null : index)
                        }
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
                      >

                        <div className="flex items-start gap-4">

                          <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition ${
                              isOpen
                                ? "border-[#d6ad62]/50 bg-[#d6ad62]/15"
                                : "border-[#d6ad62]/20 bg-[#d6ad62]/5"
                            }`}
                          >
                            <CircleHelp
                              size={20}
                              className="text-[#e6c27d]"
                            />
                          </div>

                          <div className="pt-1">

                            <span className="mb-1 block text-[10px] font-semibold tracking-[0.15em] text-[#d6ad62]">
                              QUESTION {String(index + 1).padStart(2, "0")}
                            </span>

                            <h3 className="text-sm font-semibold leading-7 text-[#f3e4ca] sm:text-base">
                              {faq.question}
                            </h3>

                          </div>

                        </div>

                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#d6ad62]/30 transition-all duration-300 ${
                            isOpen
                              ? "rotate-180 bg-[#d6ad62]/15"
                              : "bg-transparent"
                          }`}
                        >
                          <ChevronDown
                            size={19}
                            className="text-[#e6c27d]"
                          />
                        </div>

                      </button>

                      <div
                        className={`grid transition-all duration-500 ease-in-out ${
                          isOpen
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        }`}
                      >

                        <div className="overflow-hidden">

                          <div className="mx-5 mb-5 ml-[4.5rem] border-t border-[#d6ad62]/20 pt-5 sm:mx-6 sm:mb-6 sm:ml-[5rem]">

                            <p className="text-sm leading-8 text-[#c7b69a] sm:text-[15px]">
                              {faq.answer}
                            </p>

                            <Link
                              href="/booking"
                              className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-[#e6c27d] transition hover:text-[#fff3df]"
                            >
                              {isHindi
                                ? "पूजा के लिए पूछताछ करें"
                                : "Enquire for Pooja"}
                              <ArrowUpRight size={15} />
                            </Link>

                          </div>

                        </div>

                      </div>

                    </div>

                  </Reveal>
                );
              })}

            </div>

            <Reveal delay={200}>

              <div className="mt-8 rounded-2xl border border-[#d6ad62]/20 bg-[#21170f]/70 p-6 text-center">

                <CircleHelp
                  size={27}
                  className="mx-auto text-[#d6ad62]"
                />

                <h3 className="mt-3 font-[var(--font-playfair)] text-lg font-bold text-[#f3e4ca]">
                  {isHindi
                    ? "क्या आपके पास कोई अन्य प्रश्न है?"
                    : "Have another question?"}
                </h3>

                <p className="mt-2 text-sm leading-7 text-[#a99a83]">
                  {isHindi
                    ? "अधिक जानकारी के लिए हमसे संपर्क करें।"
                    : "Contact us to discuss your questions and requirements."}
                </p>

                <Link
                  href="/contact"
                  className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#d6ad62]/40 px-6 py-3 text-sm font-semibold text-[#e6c27d] transition hover:bg-[#d6ad62]/10"
                >
                  {isHindi ? "संपर्क करें" : "Contact Us"}
                  <ArrowRight size={16} />
                </Link>

              </div>

            </Reveal>

          </div>
        </section>

        {/* FINAL CTA */}

        <section className="px-5 py-20 sm:px-8 sm:py-24">

          <Reveal>

            <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[1.8rem] border border-[#d6ad62]/30 bg-gradient-to-br from-[#2a1c10] via-[#1b120b] to-[#100904] px-6 py-16 text-center shadow-2xl sm:px-12 sm:py-20">

              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#d6ad62]/10 blur-[100px]" />

              <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#d6ad62]/10 blur-[100px]" />

              <div className="relative">

                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#d6ad62]/30 bg-[#d6ad62]/10">
                  <Heart size={27} className="text-[#e6c27d]" />
                </div>

                <p className="mt-6 text-xs font-semibold tracking-[0.25em] text-[#d6ad62]">
                  {isHindi ? "जय माँ बगलामुखी" : "JAI MAA BAGLAMUKHI"}
                </p>

                <h2 className="mx-auto mt-5 max-w-3xl font-[var(--font-playfair)] text-2xl font-bold leading-tight text-[#f3e4ca] sm:text-4xl">
                  {isHindi
                    ? "माँ बगलामुखी की पूजा के लिए संपर्क करें"
                    : "Explore the Sacred Traditions of Maa Baglamukhi"}
                </h2>

                <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[#b9a88f] sm:text-base">
                  {isHindi
                    ? "पूजा, हवन, मंत्र जाप और विशेष अनुष्ठान से संबंधित जानकारी प्राप्त करने के लिए अपनी पूछताछ साझा करें।"
                    : "Share your enquiry to learn more about pooja, havan, mantra jaap and special traditional ceremonies."}
                </p>

                <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">

                  <Link
                    href="/booking"
                    className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#d6ad62] to-[#f0d18e] px-9 py-4 text-sm font-bold text-[#21170f] transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#d6ad62]/20"
                  >
                    {text.bookNow}
                    <ArrowUpRight size={19} />
                  </Link>

                  <Link
                    href="/contact"
                    className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[#d6ad62]/45 px-9 py-4 text-sm font-semibold text-[#f0d18e] transition duration-300 hover:bg-[#d6ad62]/10"
                  >
                    {isHindi ? "संपर्क करें" : "Contact Us"}
                    <ArrowRight size={18} />
                  </Link>

                </div>

              </div>

            </div>

          </Reveal>
        </section>

        </main>

        <Footer />
        <WhatsAppButton />

      </div>
    </div>
  );
}
