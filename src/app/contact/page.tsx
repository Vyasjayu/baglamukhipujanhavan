
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  User,
  Flower2,
  CheckCircle2,
} from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SectionHeading from "@/components/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";

export default function ContactPage() {
  const { lang } = useLanguage();
  const isHindi = lang === "hi";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!/^[6-9]\d{9}$/.test(phone.trim())) {
      alert(
        isHindi
          ? "कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।"
          : "Please enter a valid 10-digit mobile number."
      );
      return;
    }

    setSubmitted(true);
  }

  const inputClass =
    "w-full rounded-xl border border-[#d6ad62]/30 bg-[#100904]/75 px-4 py-4 text-sm text-[#f3e4ca] outline-none placeholder:text-[#a18d70] transition focus:border-[#e6c27d] focus:ring-2 focus:ring-[#d6ad62]/15";

  const infoCardClass =
    "group flex gap-4 rounded-2xl border border-[#d6ad62]/30 bg-[#21170f]/70 p-5 shadow-lg shadow-black/10 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-[#d6ad62]/60 hover:bg-[#21170f]/85";

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#100904] text-[#f3e4ca]">

      <Header />

      {/* BACKGROUND IMAGE */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="absolute -inset-[3%] bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/contact-bg.jpg')",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center center",
            backgroundSize: "cover",
            filter: "brightness(1.08) contrast(1.05) saturate(1.08)",
            animation: "contactBackground 60s ease-in-out infinite alternate",
            willChange: "transform",
          }}
        />

        {/* LIGHT DARK OVERLAY */}
        <div className="absolute inset-0 bg-[#100904]/30" />

        {/* GRADIENT OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#100904]/20 via-[#100904]/30 to-[#100904]/65" />

        {/* GOLDEN LIGHT EFFECT */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(214,173,98,0.16),transparent_65%)]" />

        {/* SOFT VIGNETTE */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_60%,rgba(10,5,2,0.18)_100%)]" />
      </div>

      <div className="relative z-10">

        {/* HERO SECTION */}
        <section className="relative isolate overflow-hidden border-b border-[#d6ad62]/20">
          <div className="mx-auto max-w-7xl px-5 py-20 text-center sm:px-8 sm:py-24 lg:py-28">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#d6ad62]/50 bg-[#d6ad62]/20 shadow-lg shadow-[#d6ad62]/10 backdrop-blur-sm">
              <MessageCircle size={28} className="text-[#f0d18e]" />
            </div>

            <p className="mt-7 text-xs font-semibold uppercase tracking-[0.3em] text-[#f0d18e]">
              {isHindi ? "हमसे जुड़ें" : "GET IN TOUCH"}
            </p>

            <h1 className="mt-5 font-[var(--font-playfair)] text-4xl font-bold drop-shadow-lg sm:text-5xl lg:text-6xl">
              {isHindi ? "हमसे" : "Contact"}
              <span className="block text-[#e6c27d]">
                {isHindi ? "संपर्क करें" : "Us"}
              </span>
            </h1>

            <div className="mx-auto mt-6 flex items-center justify-center gap-3">
              <span className="h-px w-12 bg-[#d6ad62]/70" />
              <Flower2 size={18} className="text-[#e6c27d]" />
              <span className="h-px w-12 bg-[#d6ad62]/70" />
            </div>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[#f0dfc2] drop-shadow-md sm:text-base">
              {isHindi
                ? "माँ बगलामुखी की पूजा, हवन और अनुष्ठान से संबंधित जानकारी के लिए अपना संदेश साझा करें।"
                : "Have a question about Maa Baglamukhi pooja, havan or traditional rituals? Share your enquiry with us."}
            </p>
          </div>
        </section>

        {/* CONTACT CONTENT */}
        <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:py-20">
          <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">

            {/* LEFT CONTACT INFORMATION */}
            <div>
              <SectionHeading
                eyebrow={isHindi ? "संपर्क जानकारी" : "CONTACT INFORMATION"}
                title={isHindi ? "हमसे बात करें" : "Let's Connect"}
                description={
                  isHindi
                    ? "अपनी आवश्यकता और प्रश्न हमारे साथ साझा करें। हम आपकी सहायता के लिए उपलब्ध हैं।"
                    : "Share your requirements and questions with us. We are here to help."
                }
              />

              <div className="mt-8 space-y-4">

                {/* LOCATION */}
                <div className={infoCardClass}>
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#d6ad62]/30 bg-[#d6ad62]/15 transition group-hover:bg-[#d6ad62]/25">
                    <MapPin size={22} className="text-[#e6c27d]" />
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#f3e4ca]">
                      {isHindi ? "स्थान" : "Location"}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-[#d0bfa4]">
                      {isHindi
                        ? "स्थान का विवरण जल्द अपडेट किया जाएगा।"
                        : "Location details will be updated here."}
                    </p>
                  </div>
                </div>

                {/* PHONE */}
                <div className={infoCardClass}>
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#d6ad62]/30 bg-[#d6ad62]/15 transition group-hover:bg-[#d6ad62]/25">
                    <Phone size={22} className="text-[#e6c27d]" />
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#f3e4ca]">
                      {isHindi ? "फोन" : "Phone"}
                    </h3>

                    <p className="mt-2 text-sm text-[#d0bfa4]">
                      {isHindi
                        ? "संपर्क नंबर जल्द अपडेट किया जाएगा।"
                        : "Contact number will be updated here."}
                    </p>
                  </div>
                </div>

                {/* EMAIL */}
                <div className={infoCardClass}>
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#d6ad62]/30 bg-[#d6ad62]/15 transition group-hover:bg-[#d6ad62]/25">
                    <Mail size={22} className="text-[#e6c27d]" />
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#f3e4ca]">
                      {isHindi ? "ईमेल" : "Email"}
                    </h3>

                    <p className="mt-2 text-sm text-[#d0bfa4]">
                      {isHindi
                        ? "ईमेल पता जल्द अपडेट किया जाएगा।"
                        : "Email address will be updated here."}
                    </p>
                  </div>
                </div>
              </div>

              {/* BLESSINGS CARD */}
              <div className="relative mt-6 overflow-hidden rounded-2xl border border-[#d6ad62]/35 bg-gradient-to-br from-[#392514]/85 to-[#17100a]/85 p-6 shadow-xl backdrop-blur-sm">

                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#d6ad62]/15 blur-2xl" />

                <div className="relative">
                  <Flower2 size={29} className="text-[#e6c27d]" />

                  <h3 className="mt-4 font-[var(--font-playfair)] text-xl font-bold text-[#f3e4ca]">
                    {isHindi
                      ? "माँ पीताम्बरा का आशीर्वाद"
                      : "With the Blessings of Maa Pitambara"}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#d0bfa4]">
                    {isHindi
                      ? "पूजा और अनुष्ठान की जानकारी के लिए अपनी पूछताछ साझा करें। हम आपको आवश्यक जानकारी देने में सहायता करेंगे।"
                      : "Send your enquiry to learn more about pooja and traditional rituals. We will help you with the relevant information."}
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT CONTACT FORM */}
            <div className="relative overflow-hidden rounded-[2rem] border border-[#d6ad62]/35 bg-[#24180f]/80 p-6 shadow-2xl shadow-black/25 backdrop-blur-md sm:p-9">

              <div className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-[#d6ad62]/12 blur-3xl" />

              <div className="pointer-events-none absolute -bottom-20 -left-20 h-52 w-52 rounded-full bg-[#d6ad62]/10 blur-3xl" />

              <div className="relative">
                {submitted ? (
                  <div className="py-12 text-center">

                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[#d6ad62]/50 bg-[#d6ad62]/20">
                      <CheckCircle2 size={38} className="text-[#e6c27d]" />
                    </div>

                    <h2 className="mt-7 font-[var(--font-playfair)] text-2xl font-bold text-[#f3e4ca]">
                      {isHindi
                        ? "संदेश विवरण तैयार है"
                        : "Message Details Ready"}
                    </h2>

                    <p className="mt-4 text-sm leading-7 text-[#d0bfa4]">
                      {isHindi
                        ? "आपका संदेश अभी केवल इस पेज पर दर्ज है। इसे भेजने या सेव करने के लिए backend या संपर्क integration जोड़ना होगा।"
                        : "Your message is currently only held on this page. A backend or contact integration is required to send or save it."}
                    </p>

                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-8 rounded-full border border-[#d6ad62]/50 px-7 py-3 text-sm font-semibold text-[#e6c27d] transition hover:bg-[#d6ad62]/15"
                    >
                      {isHindi ? "वापस जाएँ" : "Back to Form"}
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="mb-8">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e6c27d]">
                        {isHindi ? "संदेश भेजें" : "SEND A MESSAGE"}
                      </p>

                      <h2 className="mt-3 font-[var(--font-playfair)] text-2xl font-bold text-[#f3e4ca] sm:text-3xl">
                        {isHindi ? "अपनी जानकारी भरें" : "Write to Us"}
                      </h2>

                      <p className="mt-3 text-sm leading-7 text-[#d0bfa4]">
                        {isHindi
                          ? "नीचे दिए गए फॉर्म में अपनी जानकारी और प्रश्न भरें।"
                          : "Fill in the details below to prepare your enquiry."}
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">

                      {/* NAME */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-[#e0ceb0]">
                          {isHindi ? "आपका नाम *" : "Your Name *"}
                        </label>

                        <div className="relative">
                          <User
                            size={18}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#c0ad91]"
                          />

                          <input
                            required
                            autoComplete="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder={
                              isHindi ? "अपना नाम लिखें" : "Enter your name"
                            }
                            className={`${inputClass} pl-12`}
                          />
                        </div>
                      </div>

                      {/* PHONE AND EMAIL */}
                      <div className="grid gap-5 sm:grid-cols-2">

                        <div>
                          <label className="mb-2 block text-sm font-medium text-[#e0ceb0]">
                            {isHindi ? "मोबाइल नंबर *" : "Mobile Number *"}
                          </label>

                          <input
                            required
                            type="tel"
                            inputMode="numeric"
                            autoComplete="tel"
                            maxLength={10}
                            value={phone}
                            onChange={(e) =>
                              setPhone(
                                e.target.value.replace(/\D/g, "").slice(0, 10)
                              )
                            }
                            placeholder="10-digit number"
                            className={inputClass}
                          />
                        </div>

                        <div>
                          <label className="mb-2 block text-sm font-medium text-[#e0ceb0]">
                            {isHindi ? "ईमेल (वैकल्पिक)" : "Email (Optional)"}
                          </label>

                          <input
                            type="email"
                            autoComplete="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="your@email.com"
                            className={inputClass}
                          />
                        </div>
                      </div>

                      {/* SUBJECT */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-[#e0ceb0]">
                          {isHindi ? "विषय *" : "Subject *"}
                        </label>

                        <select
                          required
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          className={`${inputClass} appearance-none`}
                        >
                          <option value="" className="bg-[#21170f]">
                            {isHindi ? "विषय चुनें" : "Select a subject"}
                          </option>

                          <option value="Pooja Enquiry" className="bg-[#21170f]">
                            {isHindi ? "पूजा संबंधी जानकारी" : "Pooja Enquiry"}
                          </option>

                          <option value="Havan Enquiry" className="bg-[#21170f]">
                            {isHindi ? "हवन संबंधी जानकारी" : "Havan Enquiry"}
                          </option>

                          <option value="Anushthan Enquiry" className="bg-[#21170f]">
                            {isHindi ? "अनुष्ठान संबंधी जानकारी" : "Anushthan Enquiry"}
                          </option>

                          <option value="General Question" className="bg-[#21170f]">
                            {isHindi ? "सामान्य प्रश्न" : "General Question"}
                          </option>

                          <option value="Other" className="bg-[#21170f]">
                            {isHindi ? "अन्य" : "Other"}
                          </option>
                        </select>
                      </div>

                      {/* MESSAGE */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-[#e0ceb0]">
                          {isHindi ? "आपका संदेश *" : "Your Message *"}
                        </label>

                        <textarea
                          required
                          rows={5}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder={
                            isHindi
                              ? "अपना संदेश यहाँ लिखें..."
                              : "Write your message here..."
                          }
                          className={`${inputClass} resize-y`}
                        />
                      </div>

                      {/* SUBMIT BUTTON */}
                      <button
                        type="submit"
                        className="group flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#d6ad62] to-[#f0d18e] px-7 py-4 text-sm font-bold text-[#21170f] shadow-lg shadow-[#d6ad62]/15 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#d6ad62]/25"
                      >
                        {isHindi ? "संदेश विवरण तैयार करें" : "Review Message"}

                        <Send
                          size={17}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </button>

                      <p className="text-center text-xs leading-6 text-[#b9a88f]">
                        {isHindi
                          ? "यह फॉर्म अभी कोई जानकारी सर्वर पर नहीं भेजता।"
                          : "This form does not currently send information to a server."}
                      </p>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section className="mx-auto max-w-5xl px-5 pb-16 sm:px-8">
          <div className="rounded-3xl border border-[#d6ad62]/30 bg-gradient-to-r from-[#2a1c10]/85 to-[#17100a]/85 px-6 py-8 text-center shadow-xl backdrop-blur-sm sm:px-10">

            <Flower2 className="mx-auto text-[#e6c27d]" size={27} />

            <h2 className="mt-4 font-[var(--font-playfair)] text-2xl font-bold text-[#f3e4ca]">
              {isHindi
                ? "माँ बगलामुखी की पूजा के बारे में जानें"
                : "Know More About Maa Baglamukhi Pooja"}
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#d0bfa4]">
              {isHindi
                ? "पूजा, हवन और विशेष अनुष्ठानों की जानकारी के लिए हमारे पूजा पेज पर जाएँ।"
                : "Explore our pooja page to learn more about traditional worship, havan and special rituals."}
            </p>

            <Link
              href="/pooja-havan"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#d6ad62]/60 px-6 py-3 text-sm font-semibold text-[#e6c27d] transition hover:bg-[#d6ad62]/15"
            >
              {isHindi ? "पूजा की जानकारी देखें" : "Explore Pooja"}
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </section>

        <Footer />
      </div>

      <WhatsAppButton />

      {/* BACKGROUND ANIMATION */}
      <style jsx global>{`
        @keyframes contactBackground {
          0% {
            transform: scale(1.02);
          }

          100% {
            transform: scale(1.1);
          }
        }

        html {
          scroll-behavior: smooth;
        }

        @media (prefers-reduced-motion: reduce) {
          *,
          html {
            scroll-behavior: auto !important;
            animation: none !important;
          }
        }
      `}</style>
    </main>
  );
}
