
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Flower2,
  Image as ImageIcon,
  X,
} from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SectionHeading from "@/components/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";

const galleryImages = [
  {
    src: "/images/baglamukhi-hero.png",
    title: "Maa Baglamukhi",
    hindiTitle: "माँ बगलामुखी",
    category: "Divine Darshan",
    hindiCategory: "दिव्य दर्शन",
  },
  {
    src: "/images/kali.jpg",
    title: "Maa Kali",
    hindiTitle: "माँ काली",
    category: "Dashamahavidya",
    hindiCategory: "दशमहाविद्या",
  },
  {
    src: "/images/tara.jpg",
    title: "Maa Tara",
    hindiTitle: "माँ तारा",
    category: "Dashamahavidya",
    hindiCategory: "दशमहाविद्या",
  },
  {
    src: "/images/tripura-sundari.jpg",
    title: "Maa Tripura Sundari",
    hindiTitle: "माँ त्रिपुर सुंदरी",
    category: "Dashamahavidya",
    hindiCategory: "दशमहाविद्या",
  },
];

export default function GalleryPage() {
  const { lang } = useLanguage();
  const isHindi = lang === "hi";
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <main className="min-h-screen overflow-hidden bg-[#100904] text-[#f3e4ca]">
      <Header />

      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(214,173,98,0.16),transparent_55%),linear-gradient(180deg,#17100a,#100904)]" />

        <div className="mx-auto max-w-7xl px-5 py-20 text-center sm:px-8 lg:py-28">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#d6ad62]/30 bg-[#d6ad62]/10">
            <ImageIcon size={28} className="text-[#e6c27d]" />
          </div>

          <p className="mt-7 text-xs font-semibold uppercase tracking-[0.3em] text-[#d6ad62]">
            {isHindi ? "दिव्य झलकियाँ" : "DIVINE MOMENTS"}
          </p>

          <h1 className="mt-5 font-[var(--font-playfair)] text-4xl font-bold sm:text-5xl lg:text-6xl">
            {isHindi ? "आध्यात्मिक" : "Our Spiritual"}
            <span className="block text-[#d6ad62]">
              {isHindi ? "गैलरी" : "Gallery"}
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#b9a88f] sm:text-base">
            {isHindi
              ? "माँ बगलामुखी और दशमहाविद्या से जुड़ी दिव्य छवियों के माध्यम से भक्ति और आध्यात्मिक परंपरा की झलक देखें।"
              : "Explore devotional images celebrating Maa Baglamukhi and the Dashamahavidya tradition."}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <SectionHeading
          eyebrow={isHindi ? "चित्र संग्रह" : "IMAGE COLLECTION"}
          title={isHindi ? "दिव्य दर्शन" : "Divine Darshan"}
          description={
            isHindi
              ? "चित्र पर क्लिक करके उसे बड़े आकार में देखें।"
              : "Select an image to view it in a larger format."
          }
          centered
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((item, index) => (
            <button
              type="button"
              key={item.src}
              onClick={() => setSelectedImage(index)}
              className="group overflow-hidden rounded-3xl border border-[#d6ad62]/20 bg-[#21170f] text-left transition duration-300 hover:-translate-y-1 hover:border-[#d6ad62]/50 hover:shadow-xl hover:shadow-black/30"
            >
              <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden bg-[#17100a]">
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-contain p-2 transition duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#100904]/90 via-transparent to-transparent opacity-90" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#d6ad62]">
                    {isHindi ? item.hindiCategory : item.category}
                  </p>
                  <div className="mt-2 flex items-center justify-between gap-3">
                    <h3 className="font-[var(--font-playfair)] text-xl font-bold text-[#f3e4ca]">
                      {isHindi ? item.hindiTitle : item.title}
                    </h3>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#d6ad62]/40 bg-[#100904]/70 text-[#e6c27d]">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-16 rounded-3xl border border-[#d6ad62]/20 bg-gradient-to-r from-[#21170f] to-[#17100a] px-6 py-10 text-center sm:px-10">
          <Flower2 size={30} className="mx-auto text-[#d6ad62]" />
          <h2 className="mt-5 font-[var(--font-playfair)] text-2xl font-bold text-[#f3e4ca] sm:text-3xl">
            {isHindi ? "भक्ति और श्रद्धा का अनुभव करें" : "Explore the Path of Devotion"}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#a99a83]">
            {isHindi
              ? "माँ बगलामुखी की पूजा एवं हवन के बारे में अधिक जानकारी प्राप्त करें।"
              : "Learn more about Maa Baglamukhi pooja and traditional havan services."}
          </p>
          <Link
            href="/pooja-havan"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#d6ad62] to-[#f0d18e] px-7 py-3.5 text-sm font-bold text-[#21170f] transition hover:-translate-y-0.5"
          >
            {isHindi ? "पूजा सेवाएँ देखें" : "Explore Pooja Services"}
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
          role="presentation"
        >
          <button
            type="button"
            aria-label="Close image"
            onClick={() => setSelectedImage(null)}
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#d6ad62]/40 bg-[#21170f] text-[#e6c27d]"
          >
            <X size={22} />
          </button>

          <div
            className="flex max-h-[85vh] max-w-4xl flex-col items-center"
            onClick={(event) => event.stopPropagation()}
            role="presentation"
          >
            <img
              src={galleryImages[selectedImage].src}
              alt={galleryImages[selectedImage].title}
              className="max-h-[75vh] max-w-full rounded-2xl object-contain"
            />
            <p className="mt-4 text-center font-[var(--font-playfair)] text-xl text-[#f3e4ca]">
              {isHindi
                ? galleryImages[selectedImage].hindiTitle
                : galleryImages[selectedImage].title}
            </p>
          </div>
        </div>
      )}

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
