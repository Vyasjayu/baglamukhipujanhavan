
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Flower2,
  MessageCircle,
  User,
  Phone,
  ClipboardList,
  ShieldCheck,
  Sparkles,
  Heart,
} from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useLanguage } from "@/context/LanguageContext";

const WHATSAPP_NUMBER = "918878632431";

export default function BookingPage() {
  const { lang } = useLanguage();
  const isHindi = lang === "hi";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pooja, setPooja] = useState("");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Calculate today's date only on the client.
  // This prevents Next.js prerendering errors.
  const [localToday, setLocalToday] = useState("");

  useEffect(() => {
    const today = new Date();

    const formattedDate = new Date(
      today.getTime() - today.getTimezoneOffset() * 60000
    )
      .toISOString()
      .split("T")[0];

    setLocalToday(formattedDate);
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanMessage = message.trim();

    if (cleanName.length < 2) {
      setError(
        isHindi
          ? "कृपया अपना सही नाम दर्ज करें।"
          : "Please enter your full name."
      );
      return;
    }

    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      setError(
        isHindi
          ? "कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।"
          : "Please enter a valid 10-digit mobile number."
      );
      return;
    }

    if (!pooja) {
      setError(
        isHindi
          ? "कृपया पूजा या अनुष्ठान चुनें।"
          : "Please select a pooja or ritual."
      );
      return;
    }

    if (date && localToday && date < localToday) {
      setError(
        isHindi
          ? "कृपया आज या भविष्य की तारीख चुनें।"
          : "Please select today or a future date."
      );
      return;
    }

    const selectedPooja =
      pooja === "Other"
        ? isHindi
          ? "अन्य पूजा / अनुष्ठान"
          : "Other Pooja / Ritual"
        : pooja;

    const whatsappMessage = isHindi
      ? `🙏 *जय माँ बगलामुखी* 🙏

*पूजा एवं हवन संबंधी पूछताछ*

नमस्कार,

मैं पूजा / हवन के लिए जानकारी प्राप्त करना चाहता/चाहती हूँ।

👤 *नाम:* ${cleanName}
📱 *मोबाइल नंबर:* ${cleanPhone}
🪔 *पूजा / अनुष्ठान:* ${selectedPooja}
📅 *पसंदीदा तारीख:* ${date || "अभी तय नहीं है"}

📝 *अतिरिक्त जानकारी:*
${cleanMessage || "कोई अतिरिक्त जानकारी नहीं"}

कृपया पूजा, उपलब्धता एवं आयोजन से संबंधित जानकारी साझा करें।

धन्यवाद।
*जय माँ बगलामुखी* 🙏`
      : `🙏 *Jai Maa Baglamukhi* 🙏

*POOJA & HAVAN ENQUIRY*

Namaste,

I would like to enquire about a pooja / havan.

👤 *Name:* ${cleanName}
📱 *Mobile Number:* ${cleanPhone}
🪔 *Pooja / Ritual:* ${selectedPooja}
📅 *Preferred Date:* ${date || "Not decided yet"}

📝 *Additional Message:*
${cleanMessage || "No additional message"}

Please share the details regarding the pooja, availability and arrangements.

Thank you.
*Jai Maa Baglamukhi* 🙏`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    // Open WhatsApp after form submission.
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  const poojaOptions = [
    {
      value: "Maa Baglamukhi Pooja",
      label: isHindi ? "माँ बगलामुखी पूजा" : "Maa Baglamukhi Pooja",
    },
    {
      value: "Baglamukhi Havan",
      label: isHindi ? "बगलामुखी हवन" : "Baglamukhi Havan",
    },
    {
      value: "Special Anushthan",
      label: isHindi ? "विशेष अनुष्ठान" : "Special Anushthan",
    },
    {
      value: "Mantra Jaap",
      label: isHindi ? "मंत्र जाप" : "Mantra Jaap",
    },
    {
      value: "Griha Shanti Pooja",
      label: isHindi ? "गृह शांति पूजा" : "Griha Shanti Pooja",
    },
    {
      value: "Navgraha Shanti Pooja",
      label: isHindi ? "नवग्रह शांति पूजा" : "Navgraha Shanti Pooja",
    },
    {
      value: "Other",
      label: isHindi ? "अन्य पूजा / अनुष्ठान" : "Other / Custom Ritual",
    },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#100904] text-[#f3e4ca]">
      <Header />

      {/* HERO BANNER */}
      <section className="relative isolate overflow-hidden border-b border-[#d6ad62]/20">
        <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_top_right,rgba(214,173,98,0.20),transparent_50%),linear-gradient(180deg,#21170f,#100904)]" />

        <div className="pointer-events-none absolute -right-20 top-0 -z-10 h-80 w-80 rounded-full bg-[#d6ad62]/10 blur-[110px]" />

        <div className="pointer-events-none absolute -bottom-40 -left-20 -z-10 h-80 w-80 rounded-full bg-[#d6ad62]/10 blur-[110px]" />

        <div className="mx-auto max-w-7xl px-5 pb-12 pt-12 sm:px-8 sm:pb-16 sm:pt-16 lg:px-10">
          <Link
            href="/pooja-havan"
            className="inline-flex items-center gap-2 rounded-full border border-[#d6ad62]/20 bg-[#100904]/40 px-4 py-2.5 text-sm text-[#c9b99f] transition hover:border-[#d6ad62]/50 hover:text-[#e6c27d]"
          >
            <ArrowLeft size={16} />
            {isHindi ? "पूजा एवं हवन" : "Pooja & Havan"}
          </Link>

          <div className="mx-auto mt-12 max-w-3xl text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#d6ad62]/30 bg-[#d6ad62]/10 shadow-lg shadow-black/20">
              <Flower2 size={30} className="text-[#e6c27d]" />
            </div>

            <p className="mt-7 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#d6ad62] sm:text-xs">
              {isHindi
                ? "माँ बगलामुखी की कृपा"
                : "BLESSINGS OF MAA BAGLAMUKHI"}
            </p>

            <h1 className="mt-4 font-[var(--font-playfair)] text-4xl font-bold leading-tight text-[#fff3df] sm:text-5xl lg:text-6xl">
              {isHindi ? "पूजा एवं हवन" : "Pooja & Havan"}
              <span className="mt-2 block text-[#d6ad62]">
                {isHindi ? "पूछताछ फॉर्म" : "Enquiry Form"}
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#b9a88f] sm:text-base">
              {isHindi
                ? "अपनी पूजा, हवन या अनुष्ठान से संबंधित जानकारी साझा करें। नीचे दिया गया फॉर्म भरें और अपनी पूछताछ WhatsApp के माध्यम से भेजें।"
                : "Share your requirements for pooja, havan or a traditional ritual. Complete the form below and send your enquiry directly through WhatsApp."}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d6ad62]/20 bg-[#21170f]/60 px-4 py-2 text-xs text-[#d6c29f]">
                <ShieldCheck size={15} className="text-[#e6c27d]" />
                {isHindi ? "आसान पूछताछ" : "Easy Enquiry"}
              </span>

              <span className="inline-flex items-center gap-2 rounded-full border border-[#d6ad62]/20 bg-[#21170f]/60 px-4 py-2 text-xs text-[#d6c29f]">
                <MessageCircle size={15} className="text-[#e6c27d]" />
                WhatsApp
              </span>

              <span className="inline-flex items-center gap-2 rounded-full border border-[#d6ad62]/20 bg-[#21170f]/60 px-4 py-2 text-xs text-[#d6c29f]">
                <Heart size={15} className="text-[#e6c27d]" />
                {isHindi ? "श्रद्धा एवं भक्ति" : "Faith & Devotion"}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* BOOKING CONTENT */}
      <section className="relative py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 lg:px-10">

          {/* LEFT INFORMATION */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="mb-7">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#d6ad62]">
                {isHindi ? "पूछताछ प्रक्रिया" : "ENQUIRY PROCESS"}
              </p>

              <h2 className="mt-4 font-[var(--font-playfair)] text-3xl font-bold leading-tight text-[#f3e4ca] sm:text-4xl">
                {isHindi
                  ? "अपनी आवश्यकता हमें बताएं"
                  : "Share Your Requirements"}
              </h2>

              <p className="mt-5 text-sm leading-8 text-[#a99a83] sm:text-base">
                {isHindi
                  ? "पूजा और हवन से संबंधित जानकारी के लिए अपनी जानकारी भरें। आपका फॉर्म WhatsApp पर खुलेगा, जहाँ आप उसे भेज सकते हैं।"
                  : "Fill in your details to enquire about pooja and havan arrangements. Your completed form will open in WhatsApp, ready for you to send."}
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  icon: ClipboardList,
                  title: isHindi ? "पूजा का चयन" : "Select Your Pooja",
                  description: isHindi
                    ? "अपनी पसंद का पूजा या अनुष्ठान चुनें।"
                    : "Choose your preferred pooja or ritual.",
                },
                {
                  icon: CalendarDays,
                  title: isHindi ? "तारीख साझा करें" : "Share Preferred Date",
                  description: isHindi
                    ? "अपनी सुविधानुसार तारीख बताएं।"
                    : "Mention a convenient preferred date.",
                },
                {
                  icon: MessageCircle,
                  title: isHindi ? "WhatsApp पर भेजें" : "Send via WhatsApp",
                  description: isHindi
                    ? "पूरी जानकारी WhatsApp पर भेजें।"
                    : "Send all your enquiry details through WhatsApp.",
                },
              ].map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="flex gap-4 rounded-2xl border border-[#d6ad62]/15 bg-[#1b120b] p-5 transition hover:border-[#d6ad62]/35"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#d6ad62]/25 bg-[#d6ad62]/10">
                      <Icon size={22} className="text-[#e6c27d]" />
                    </div>

                    <div>
                      <p className="text-[10px] font-semibold tracking-widest text-[#d6ad62]">
                        STEP 0{index + 1}
                      </p>

                      <h3 className="mt-1 font-[var(--font-playfair)] text-lg font-bold text-[#f3e4ca]">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-xs leading-6 text-[#a99a83] sm:text-sm">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* WHATSAPP INFO */}
            <div className="mt-7 overflow-hidden rounded-2xl border border-[#d6ad62]/25 bg-gradient-to-br from-[#2a1c10] to-[#17100a] p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d6ad62]/30 bg-[#d6ad62]/10">
                  <MessageCircle size={22} className="text-[#e6c27d]" />
                </div>

                <div>
                  <h3 className="font-[var(--font-playfair)] text-lg font-bold text-[#f3e4ca]">
                    {isHindi ? "WhatsApp पूछताछ" : "WhatsApp Enquiry"}
                  </h3>
                  <p className="text-xs text-[#a99a83]">
                    {isHindi ? "संपर्क नंबर" : "Contact Number"}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-2xl font-semibold tracking-wider text-[#f0d18e]">
                +91 88786 32431
              </p>

              <p className="mt-3 text-xs leading-6 text-[#a99a83]">
                {isHindi
                  ? "फॉर्म भरने के बाद WhatsApp खुलेगा। अपनी पूछताछ भेजने के लिए WhatsApp में Send दबाएं।"
                  : "WhatsApp will open with your enquiry. Press Send in WhatsApp to submit it."}
              </p>
            </div>
          </aside>

          {/* FORM */}
          <div className="relative">
            <div className="absolute -inset-2 rounded-[2rem] border border-[#d6ad62]/10" />

            <div className="relative rounded-[1.7rem] border border-[#d6ad62]/25 bg-gradient-to-b from-[#24190f] to-[#17100a] p-6 shadow-2xl shadow-black/30 sm:p-9 lg:p-10">

              <div className="mb-9 flex items-start justify-between gap-4 border-b border-[#d6ad62]/15 pb-7">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#d6ad62]">
                    <Sparkles size={15} />
                    {isHindi ? "पूछताछ फॉर्म" : "ENQUIRY FORM"}
                  </div>

                  <h2 className="mt-3 font-[var(--font-playfair)] text-2xl font-bold text-[#f3e4ca] sm:text-3xl">
                    {isHindi ? "अपनी जानकारी भरें" : "Your Details"}
                  </h2>

                  <p className="mt-2 text-xs text-[#a99a83] sm:text-sm">
                    {isHindi
                      ? "कृपया सभी आवश्यक जानकारी सही भरें।"
                      : "Please provide the required information correctly."}
                  </p>
                </div>

                <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#d6ad62]/20 bg-[#d6ad62]/10 sm:flex">
                  <Flower2 size={27} className="text-[#e6c27d]" />
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">

                {/* NAME */}
                <div>
                  <label
                    htmlFor="booking-name"
                    className="mb-2.5 block text-sm font-medium text-[#d5c3a6]"
                  >
                    {isHindi ? "पूरा नाम" : "Full Name"}
                    <span className="ml-1 text-[#e6c27d]">*</span>
                  </label>

                  <div className="relative">
                    <User
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a99a83]"
                    />

                    <input
                      id="booking-name"
                      required
                      minLength={2}
                      maxLength={80}
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={
                        isHindi ? "अपना पूरा नाम लिखें" : "Enter your full name"
                      }
                      className="w-full rounded-xl border border-[#d6ad62]/20 bg-[#100904]/90 py-4 pl-12 pr-4 text-sm text-[#f3e4ca] outline-none transition placeholder:text-[#746754] focus:border-[#d6ad62]/70 focus:ring-2 focus:ring-[#d6ad62]/10"
                    />
                  </div>
                </div>

                {/* PHONE */}
                <div>
                  <label
                    htmlFor="booking-phone"
                    className="mb-2.5 block text-sm font-medium text-[#d5c3a6]"
                  >
                    {isHindi ? "मोबाइल नंबर" : "Mobile Number"}
                    <span className="ml-1 text-[#e6c27d]">*</span>
                  </label>

                  <div className="relative">
                    <Phone
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a99a83]"
                    />

                    <span className="absolute left-11 top-1/2 -translate-y-1/2 text-sm text-[#a99a83]">
                      +91
                    </span>

                    <input
                      id="booking-phone"
                      required
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      maxLength={10}
                      value={phone}
                      onChange={(e) =>
                        setPhone(
                          e.target.value.replace(/\D/g, "").slice(0, 10)
                        )
                      }
                      placeholder="Enter 10-digit number"
                      className="w-full rounded-xl border border-[#d6ad62]/20 bg-[#100904]/90 py-4 pl-[5.1rem] pr-4 text-sm text-[#f3e4ca] outline-none transition placeholder:text-[#746754] focus:border-[#d6ad62]/70 focus:ring-2 focus:ring-[#d6ad62]/10"
                    />
                  </div>

                  <p className="mt-2 text-[11px] text-[#82745f]">
                    {isHindi
                      ? "अपना सक्रिय 10 अंकों का मोबाइल नंबर दर्ज करें।"
                      : "Enter your active 10-digit mobile number."}
                  </p>
                </div>

                {/* POOJA */}
                <div>
                  <label
                    htmlFor="booking-pooja"
                    className="mb-2.5 block text-sm font-medium text-[#d5c3a6]"
                  >
                    {isHindi ? "पूजा / अनुष्ठान चुनें" : "Select Pooja / Ritual"}
                    <span className="ml-1 text-[#e6c27d]">*</span>
                  </label>

                  <div className="relative">
                    <ClipboardList
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a99a83]"
                    />

                    <select
                      id="booking-pooja"
                      required
                      value={pooja}
                      onChange={(e) => setPooja(e.target.value)}
                      className="w-full appearance-none rounded-xl border border-[#d6ad62]/20 bg-[#100904]/90 py-4 pl-12 pr-10 text-sm text-[#f3e4ca] outline-none transition focus:border-[#d6ad62]/70 focus:ring-2 focus:ring-[#d6ad62]/10"
                    >
                      <option value="" className="bg-[#17100a]">
                        {isHindi ? "अपनी पूजा चुनें" : "Choose your pooja"}
                      </option>

                      {poojaOptions.map((item) => (
                        <option
                          key={item.value}
                          value={item.value}
                          className="bg-[#17100a]"
                        >
                          {item.label}
                        </option>
                      ))}
                    </select>

                    <ArrowRight
                      size={16}
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 rotate-90 text-[#a99a83]"
                    />
                  </div>
                </div>

                {/* DATE */}
                <div>
                  <label
                    htmlFor="booking-date"
                    className="mb-2.5 block text-sm font-medium text-[#d5c3a6]"
                  >
                    {isHindi ? "पसंदीदा तारीख" : "Preferred Date"}
                    <span className="ml-1 text-xs text-[#82745f]">
                      ({isHindi ? "वैकल्पिक" : "Optional"})
                    </span>
                  </label>

                  <div className="relative">
                    <CalendarDays
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a99a83]"
                    />

                    <input
                      id="booking-date"
                      type="date"
                      min={localToday || undefined}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full rounded-xl border border-[#d6ad62]/20 bg-[#100904]/90 py-4 pl-12 pr-4 text-sm text-[#f3e4ca] outline-none transition focus:border-[#d6ad62]/70 focus:ring-2 focus:ring-[#d6ad62]/10"
                    />
                  </div>
                </div>

                {/* MESSAGE */}
                <div>
                  <label
                    htmlFor="booking-message"
                    className="mb-2.5 block text-sm font-medium text-[#d5c3a6]"
                  >
                    {isHindi ? "अतिरिक्त जानकारी" : "Additional Message"}
                    <span className="ml-1 text-xs text-[#82745f]">
                      ({isHindi ? "वैकल्पिक" : "Optional"})
                    </span>
                  </label>

                  <textarea
                    id="booking-message"
                    rows={5}
                    maxLength={1000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      isHindi
                        ? "अपनी आवश्यकता, प्रश्न या पूजा से संबंधित जानकारी लिखें..."
                        : "Write your requirements, questions or any additional details..."
                    }
                    className="w-full resize-y rounded-xl border border-[#d6ad62]/20 bg-[#100904]/90 px-4 py-4 text-sm leading-7 text-[#f3e4ca] outline-none transition placeholder:text-[#746754] focus:border-[#d6ad62]/70 focus:ring-2 focus:ring-[#d6ad62]/10"
                  />

                  <p className="mt-2 text-right text-[11px] text-[#82745f]">
                    {message.length}/1000
                  </p>
                </div>

                {/* ERROR */}
                {error && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-xl border border-red-400/25 bg-red-950/30 p-4 text-sm leading-6 text-red-200"
                  >
                    <ShieldCheck size={18} className="mt-0.5 shrink-0" />
                    {error}
                  </div>
                )}

                {/* WHATSAPP BUTTON */}
                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#d6ad62] to-[#f0d18e] px-7 py-4 text-sm font-bold text-[#21170f] shadow-[0_10px_35px_rgba(214,173,98,0.15)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(214,173,98,0.3)] active:translate-y-0"
                >
                  <MessageCircle size={20} />
                  {isHindi
                    ? "WhatsApp पर पूछताछ भेजें"
                    : "Send Enquiry on WhatsApp"}
                  <ArrowUpRight
                    size={19}
                    className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </button>

                <div className="flex items-start gap-3 rounded-xl border border-[#d6ad62]/15 bg-[#100904]/50 p-4">
                  <ShieldCheck
                    size={18}
                    className="mt-0.5 shrink-0 text-[#d6ad62]"
                  />

                  <p className="text-xs leading-6 text-[#a99a83]">
                    {isHindi
                      ? "आपकी जानकारी WhatsApp में संदेश के रूप में खुलेगी। संदेश भेजने के लिए WhatsApp में Send दबाना आवश्यक है। पूजा की बुकिंग उपलब्धता और पुष्टि पर निर्भर करेगी।"
                      : "Your information will open as a WhatsApp message. You must press Send in WhatsApp to submit it. Pooja arrangements remain subject to availability and confirmation."}
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM MESSAGE */}
      <section className="px-5 pb-16 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 rounded-2xl border border-[#d6ad62]/20 bg-[#1b120b] p-6 text-center sm:flex-row sm:p-8 sm:text-left">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#d6ad62]/25 bg-[#d6ad62]/10">
              <Flower2 size={24} className="text-[#e6c27d]" />
            </div>

            <div>
              <h3 className="font-[var(--font-playfair)] text-lg font-bold text-[#f3e4ca]">
                {isHindi ? "जय माँ बगलामुखी" : "Jai Maa Baglamukhi"}
              </h3>
              <p className="mt-1 text-xs text-[#a99a83]">
                {isHindi
                  ? "श्रद्धा और भक्ति के साथ"
                  : "With faith and devotion"}
              </p>
            </div>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#e6c27d] transition hover:text-[#f0d18e]"
          >
            {isHindi ? "होम पेज पर जाएं" : "Back to Home"}
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
