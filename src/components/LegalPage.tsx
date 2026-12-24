
"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useLanguage } from "@/context/LanguageContext";

type LegalSection = {
  title: string;
  titleHi: string;
  content: string;
  contentHi: string;
};

type LegalPageProps = {
  title: string;
  titleHi: string;
  description: string;
  descriptionHi: string;
  sections: LegalSection[];
};

export default function LegalPage({
  title,
  titleHi,
  description,
  descriptionHi,
  sections,
}: LegalPageProps) {
  const { lang } = useLanguage();
  const hi = lang === "hi";

  return (
    <main className="min-h-screen overflow-hidden bg-[#100904] text-[#f3e4ca]">
      <Header />

      <section className="bg-[radial-gradient(ellipse_at_top,rgba(214,173,98,0.15),transparent_65%)] px-5 py-20 text-center">
        <p className="text-xs font-semibold tracking-[0.3em] text-[#d6ad62]">
          PITAMBARA DHAM
        </p>
        <h1 className="mt-5 font-[var(--font-playfair)] text-4xl font-bold sm:text-5xl">
          {hi ? titleHi : title}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[#a99a83]">
          {hi ? descriptionHi : description}
        </p>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-14 sm:px-8 lg:py-20">
        <div className="space-y-5">
          {sections.map((section, index) => (
            <article
              key={section.title}
              className="rounded-2xl border border-[#d6ad62]/15 bg-gradient-to-b from-[#21170f] to-[#17100a] p-6 sm:p-8"
            >
              <div className="flex gap-4">
                <span className="font-[var(--font-playfair)] text-xl text-[#d6ad62]/60">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2 className="font-[var(--font-playfair)] text-xl font-bold text-[#e6c27d]">
                    {hi ? section.titleHi : section.title}
                  </h2>
                  <p className="mt-4 text-sm leading-8 text-[#b9a88f]">
                    {hi ? section.contentHi : section.content}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-10 text-center text-xs leading-7 text-[#82745f]">
          {hi
            ? "यह सामान्य वेबसाइट जानकारी है। वास्तविक संचालन और कानूनी आवश्यकताओं के अनुसार इसे अपडेट करें।"
            : "This is general website information. Review and update it to reflect actual operations and applicable legal requirements."}
        </p>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
