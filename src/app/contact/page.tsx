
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

  return (
    <main className="min-h-screen overflow-hidden bg-[#100904] text-[#f3e4ca]">
      <Header />

      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(214,173,98,0.16),transparent_50%),linear-gradient(180deg,#17100a,#100904)]" />

        <div className="mx-auto max-w-7xl px-5 py-20 text-center sm:px-8 lg:py-24">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#d6ad62]/30 bg-[#d6ad62]/10">
            <MessageCircle size={28} className="text-[#e6c27d]" />
          </div>

          <p className="mt-7 text-xs font-semibold uppercase tracking-[0.3em] text-[#d6ad62]">
            {isHindi ? "हमसे जुड़ें" : "GET IN TOUCH"}
          </p>

          <h1 className="mt-5 font-[var(--font-playfair)] text-4xl font-bold sm:text-5xl lg:text-6xl">
            {isHindi ? "हमसे" : "Contact"}
            <span className="block text-[#d6ad62]">
              {isHindi ? "संपर्क करें" : "Us"}
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#b9a88f] sm:text-base">
            {isHindi
              ? "माँ बगलामुखी की पूजा, हवन और अनुष्ठान से संबंधित जानकारी के लिए अपना संदेश साझा करें।"
              : "Have a question about Maa Baglamukhi pooja, havan or traditional rituals? Share your enquiry with us."}
          </p>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          {/* LEFT INFO */}
          <div>
            <SectionHeading
              eyebrow={isHindi ? "संपर्क जानकारी" : "CONTACT INFORMATION"}
              title={isHindi ? "हमसे बात करें" : "Let's Connect"}
              description={
                isHindi
                  ? "अपनी आवश्यकता और प्रश्न हमारे साथ साझा करें।"
                  : "Share your requirements and questions with us."
              }
            />

            <div className="mt-9 space-y-5">
              <div className="flex gap-4 rounded-2xl border border-[#d6ad62]/20 bg-[#21170f] p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#d6ad62]/10">
                  <MapPin size={22} className="text-[#e6c27d]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#f3e4ca]">
                    {isHindi ? "स्थान" : "Location"}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#a99a83]">
                    {isHindi
                      ? "स्थान का विवरण जल्द अपडेट किया जाएगा।"
                      : "Location details will be updated here."}
                  </p>
                </div>
              </div>

              <div className="flex gap-4 rounded-2xl border border-[#d6ad62]/20 bg-[#21170f] p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#d6ad62]/10">
                  <Phone size={22} className="text-[#e6c27d]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#f3e4ca]">
                    {isHindi ? "फोन" : "Phone"}
                  </h3>
                  <p className="mt-2 text-sm text-[#a99a83]">
                    {isHindi
                      ? "संपर्क नंबर जल्द अपडेट किया जाएगा।"
                      : "Contact number will be updated here."}
                  </p>
                </div>
              </div>

              <div className="flex gap-4 rounded-2xl border border-[#d6ad62]/20 bg-[#21170f] p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#d6ad62]/10">
                  <Mail size={22} className="text-[#e6c27d]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#f3e4ca]">
                    {isHindi ? "ईमेल" : "Email"}
                  </h3>
                  <p className="mt-2 text-sm text-[#a99a83]">
                    {isHindi
                      ? "ईमेल पता जल्द अपडेट किया जाएगा।"
                      : "Email address will be updated here."}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 rounded-2xl border border-[#d6ad62]/20 bg-gradient-to-br from-[#2a1c10] to-[#17100a] p-6">
              <Flower2 size={27} className="text-[#d6ad62]" />
              <h3 className="mt-4 font-[var(--font-playfair)] text-xl font-bold text-[#f3e4ca]">
                {isHindi ? "माँ पीताम्बरा का आशीर्वाद" : "With the Blessings of Maa Pitambara"}
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#a99a83]">
                {isHindi
                  ? "पूजा और अनुष्ठान की जानकारी के लिए अपनी पूछताछ साझा करें।"
                  : "Send your enquiry to learn more about pooja and traditional rituals."}
              </p>
            </div>
          </div>

          {/* RIGHT FORM */}
          <div className="rounded-[2rem] border border-[#d6ad62]/20 bg-gradient-to-b from-[#21170f] to-[#17100a] p-6 shadow-2xl shadow-black/20 sm:p-9">
            {submitted ? (
              <div className="py-12 text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[#d6ad62]/30 bg-[#d6ad62]/10">
                  <CheckCircle2 size={38} className="text-[#e6c27d]" />
                </div>

                <h2 className="mt-7 font-[var(--font-playfair)] text-2xl font-bold text-[#f3e4ca]">
                  {isHindi ? "संदेश विवरण तैयार है" : "Message Details Ready"}
                </h2>

                <p className="mt-4 text-sm leading-7 text-[#a99a83]">
                  {isHindi
                    ? "आपका संदेश अभी केवल इस पेज पर दर्ज है। इसे भेजने या सेव करने के लिए backend या संपर्क integration जोड़ना होगा।"
                    : "Your message is currently only held on this page. A backend or contact integration is required to send or save it."}
                </p>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-8 rounded-full border border-[#d6ad62]/40 px-7 py-3 text-sm font-semibold text-[#e6c27d] transition hover:bg-[#d6ad62]/10"
                >
                  {isHindi ? "वापस जाएँ" : "Back to Form"}
                </button>
              </div>
            ) : (
              <>
                <div className="mb-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d6ad62]">
                    {isHindi ? "संदेश भेजें" : "SEND A MESSAGE"}
                  </p>
                  <h2 className="mt-3 font-[var(--font-playfair)] text-2xl font-bold text-[#f3e4ca]">
                    {isHindi ? "अपनी जानकारी भरें" : "Write to Us"}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-[#a99a83]">
                    {isHindi
                      ? "नीचे दिए गए फॉर्म में अपनी जानकारी भरें।"
                      : "Fill in the details below to prepare your enquiry."}
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="mb-2 block text-sm text-[#c9b99f]">
                      {isHindi ? "आपका नाम *" : "Your Name *"}
                    </label>
                    <div className="relative">
                      <User
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a99a83]"
                      />
                      <input
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={isHindi ? "अपना नाम लिखें" : "Enter your name"}
                        className="w-full rounded-xl border border-[#d6ad62]/20 bg-[#100904] py-4 pl-12 pr-4 text-sm text-[#f3e4ca] outline-none placeholder:text-[#746754] focus:border-[#d6ad62]/70"
                      />
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm text-[#c9b99f]">
                        {isHindi ? "मोबाइल नंबर *" : "Mobile Number *"}
                      </label>
                      <input
                        required
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        value={phone}
                        onChange={(e) =>
                          setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                        }
                        placeholder="10-digit number"
                        className="w-full rounded-xl border border-[#d6ad62]/20 bg-[#100904] px-4 py-4 text-sm text-[#f3e4ca] outline-none placeholder:text-[#746754] focus:border-[#d6ad62]/70"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm text-[#c9b99f]">
                        {isHindi ? "ईमेल (वैकल्पिक)" : "Email (Optional)"}
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        className="w-full rounded-xl border border-[#d6ad62]/20 bg-[#100904] px-4 py-4 text-sm text-[#f3e4ca] outline-none placeholder:text-[#746754] focus:border-[#d6ad62]/70"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm text-[#c9b99f]">
                      {isHindi ? "विषय *" : "Subject *"}
                    </label>
                    <select
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full rounded-xl border border-[#d6ad62]/20 bg-[#100904] px-4 py-4 text-sm text-[#f3e4ca] outline-none focus:border-[#d6ad62]/70"
                    >
                      <option value="" className="bg-[#17100a]">
                        {isHindi ? "विषय चुनें" : "Select a subject"}
                      </option>
                      <option value="Pooja Enquiry">Pooja Enquiry</option>
                      <option value="Havan Enquiry">Havan Enquiry</option>
                      <option value="Anushthan Enquiry">Anushthan Enquiry</option>
                      <option value="General Question">General Question</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm text-[#c9b99f]">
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
                      className="w-full resize-y rounded-xl border border-[#d6ad62]/20 bg-[#100904] px-4 py-4 text-sm text-[#f3e4ca] outline-none placeholder:text-[#746754] focus:border-[#d6ad62]/70"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#d6ad62] to-[#f0d18e] px-7 py-4 text-sm font-bold text-[#21170f] transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#d6ad62]/10"
                  >
                    {isHindi ? "संदेश विवरण तैयार करें" : "Review Message"}
                    <Send size={17} />
                  </button>

                  <p className="text-center text-xs leading-6 text-[#82745f]">
                    {isHindi
                      ? "यह फॉर्म अभी कोई जानकारी सर्वर पर नहीं भेजता।"
                      : "This form does not currently send information to a server."}
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
