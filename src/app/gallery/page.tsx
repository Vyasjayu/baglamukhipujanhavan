
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Flower2,
  Image as ImageIcon,
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Images,
  Camera,
} from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SectionHeading from "@/components/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";

type GalleryCategory = "all" | "darshan" | "mahavidya" | "rituals" | "temple";

const galleryImages = [
  {
    src: "/images/baglamukhi-hero.png",
    title: "Maa Baglamukhi",
    hindiTitle: "माँ बगलामुखी",
    category: "Divine Darshan",
    hindiCategory: "दिव्य दर्शन",
    type: "darshan",
    description: "Divine blessings of Maa Baglamukhi.",
    hindiDescription: "माँ बगलामुखी के दिव्य स्वरूप के दर्शन।",
  },
  {
    src: "/images/kali.jpg",
    title: "Maa Kali",
    hindiTitle: "माँ काली",
    category: "Dashamahavidya",
    hindiCategory: "दशमहाविद्या",
    type: "mahavidya",
    description: "The divine form of Maa Kali.",
    hindiDescription: "माँ काली के दिव्य स्वरूप की झलक।",
  },
  {
    src: "/images/tara.jpg",
    title: "Maa Tara",
    hindiTitle: "माँ तारा",
    category: "Dashamahavidya",
    hindiCategory: "दशमहाविद्या",
    type: "mahavidya",
    description: "A sacred form of the Divine Mother.",
    hindiDescription: "माँ तारा के पावन स्वरूप के दर्शन।",
  },
  {
    src: "/images/tripura-sundari.jpg",
    title: "Maa Tripura Sundari",
    hindiTitle: "माँ त्रिपुर सुंदरी",
    category: "Dashamahavidya",
    hindiCategory: "दशमहाविद्या",
    type: "mahavidya",
    description: "The beautiful divine form of Maa Tripura Sundari.",
    hindiDescription: "माँ त्रिपुर सुंदरी के अलौकिक स्वरूप की झलक।",
  },
  {
    src: "/images/bhuvaneshwari.jpg",
    title: "Maa Bhuvaneshwari",
    hindiTitle: "माँ भुवनेश्वरी",
    category: "Dashamahavidya",
    hindiCategory: "दशमहाविद्या",
    type: "mahavidya",
    description: "The divine universal form of Maa Bhuvaneshwari.",
    hindiDescription: "माँ भुवनेश्वरी के दिव्य स्वरूप के दर्शन।",
  },
  {
    src: "/images/bhairavi.jpg",
    title: "Maa Bhairavi",
    hindiTitle: "माँ भैरवी",
    category: "Dashamahavidya",
    hindiCategory: "दशमहाविद्या",
    type: "mahavidya",
    description: "The sacred form of Maa Bhairavi.",
    hindiDescription: "माँ भैरवी के पावन स्वरूप की झलक।",
  },
  {
    src: "/images/chhinnamasta.jpg",
    title: "Maa Chhinnamasta",
    hindiTitle: "माँ छिन्नमस्ता",
    category: "Dashamahavidya",
    hindiCategory: "दशमहाविद्या",
    type: "mahavidya",
    description: "A powerful form of the Divine Mother.",
    hindiDescription: "माँ छिन्नमस्ता के दिव्य स्वरूप के दर्शन।",
  },
  {
    src: "/images/dhumavati.jpg",
    title: "Maa Dhumavati",
    hindiTitle: "माँ धूमावती",
    category: "Dashamahavidya",
    hindiCategory: "दशमहाविद्या",
    type: "mahavidya",
    description: "The sacred form of Maa Dhumavati.",
    hindiDescription: "माँ धूमावती के पावन स्वरूप की झलक।",
  },
  {
    src: "/images/baglamukhi-temple.jpg",
    title: "Sacred Temple",
    hindiTitle: "पावन मंदिर",
    category: "Temple & Darshan",
    hindiCategory: "मंदिर दर्शन",
    type: "temple",
    description: "A glimpse of a sacred temple atmosphere.",
    hindiDescription: "पावन मंदिर और आध्यात्मिक वातावरण की झलक।",
  },
  {
    src: "/images/pooja-havan.jpg",
    title: "Pooja & Havan",
    hindiTitle: "पूजा एवं हवन",
    category: "Sacred Rituals",
    hindiCategory: "पावन अनुष्ठान",
    type: "rituals",
    description: "Traditional pooja and havan arrangements.",
    hindiDescription: "पारंपरिक पूजा एवं हवन की पावन झलक।",
  },
];

const filters: {
  value: GalleryCategory;
  label: string;
  hindiLabel: string;
}[] = [
  { value: "all", label: "All Images", hindiLabel: "सभी चित्र" },
  { value: "darshan", label: "Divine Darshan", hindiLabel: "दिव्य दर्शन" },
  { value: "mahavidya", label: "Dashamahavidya", hindiLabel: "दशमहाविद्या" },
  { value: "rituals", label: "Pooja & Havan", hindiLabel: "पूजा एवं हवन" },
  { value: "temple", label: "Temple", hindiLabel: "मंदिर" },
];

export default function GalleryPage() {
  const { lang } = useLanguage();
  const isHindi = lang === "hi";

  const [activeFilter, setActiveFilter] =
    useState<GalleryCategory>("all");

  const [selectedImage, setSelectedImage] =
    useState<number | null>(null);

  const filteredImages = galleryImages.filter(
    (item) =>
      activeFilter === "all" || item.type === activeFilter
  );

  const activeImage =
    selectedImage !== null ? filteredImages[selectedImage] : null;

  function closePreview() {
    setSelectedImage(null);
  }

  function showPrevious() {
    if (selectedImage === null) return;

    setSelectedImage(
      (selectedImage - 1 + filteredImages.length) %
        filteredImages.length
    );
  }

  function showNext() {
    if (selectedImage === null) return;

    setSelectedImage(
      (selectedImage + 1) % filteredImages.length
    );
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (selectedImage === null) return;

      if (event.key === "Escape") closePreview();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImage, filteredImages.length]);

  function changeFilter(filter: GalleryCategory) {
    setActiveFilter(filter);
    setSelectedImage(null);
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#100904] text-[#f3e4ca]">
      <Header />

      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden border-b border-[#d6ad62]/15">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(214,173,98,0.19),transparent_60%),linear-gradient(180deg,#24170d,#100904)]" />

        <div className="absolute -left-24 top-10 -z-10 h-64 w-64 rounded-full bg-[#d6ad62]/10 blur-[100px]" />
        <div className="absolute -right-24 bottom-0 -z-10 h-64 w-64 rounded-full bg-[#d6ad62]/10 blur-[100px]" />

        <div className="mx-auto max-w-7xl px-5 py-20 text-center sm:px-8 sm:py-24 lg:py-28">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#d6ad62]/40 bg-[#d6ad62]/10 shadow-lg shadow-[#d6ad62]/10">
            <Images size={28} className="text-[#e6c27d]" />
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

          <div className="mx-auto mt-6 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#d6ad62]/50" />
            <Flower2 size={18} className="text-[#d6ad62]" />
            <span className="h-px w-12 bg-[#d6ad62]/50" />
          </div>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[#c9b99f] sm:text-base">
            {isHindi
              ? "माँ बगलामुखी और दशमहाविद्या से जुड़ी दिव्य छवियों के माध्यम से भक्ति और आध्यात्मिक परंपरा की झलक देखें।"
              : "Explore devotional images celebrating Maa Baglamukhi, the Dashamahavidya tradition and sacred rituals."}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <div className="flex items-center gap-2 rounded-full border border-[#d6ad62]/25 bg-[#21170f]/70 px-5 py-2.5 text-xs text-[#e6c27d]">
              <ImageIcon size={15} />
              {galleryImages.length} {isHindi ? "चित्र" : "Images"}
            </div>

            <div className="flex items-center gap-2 rounded-full border border-[#d6ad62]/25 bg-[#21170f]/70 px-5 py-2.5 text-xs text-[#e6c27d]">
              <Sparkles size={15} />
              {isHindi ? "दिव्य दर्शन" : "Divine Collection"}
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:py-20">

        <SectionHeading
          eyebrow={isHindi ? "चित्र संग्रह" : "IMAGE COLLECTION"}
          title={isHindi ? "दिव्य दर्शन" : "Divine Darshan"}
          description={
            isHindi
              ? "माँ के विभिन्न दिव्य स्वरूपों और पावन परंपराओं के दर्शन करें। चित्र पर क्लिक करके उसे बड़े आकार में देखें।"
              : "Explore the divine forms of the Goddess and sacred traditions. Click any image to view it in a larger format."
          }
          centered
        />

        {/* FILTER BUTTONS */}
        <div className="mt-9 flex flex-wrap justify-center gap-2.5">
          {filters.map((filter) => {
            const isActive = activeFilter === filter.value;

            return (
              <button
                key={filter.value}
                type="button"
                onClick={() => changeFilter(filter.value)}
                className={`rounded-full border px-5 py-2.5 text-xs font-semibold transition duration-300 sm:text-sm ${
                  isActive
                    ? "border-[#d6ad62] bg-gradient-to-r from-[#d6ad62] to-[#f0d18e] text-[#21170f] shadow-lg shadow-[#d6ad62]/10"
                    : "border-[#d6ad62]/25 bg-[#21170f]/70 text-[#c9b99f] hover:border-[#d6ad62]/60 hover:bg-[#d6ad62]/10 hover:text-[#e6c27d]"
                }`}
              >
                {isHindi ? filter.hindiLabel : filter.label}
              </button>
            );
          })}
        </div>

        {/* IMAGE COUNT */}
        <div className="mb-5 mt-10 flex items-center justify-between">
          <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#b9a88f]">
            {isHindi ? "चित्र संग्रह" : "OUR COLLECTION"}
          </p>

          <p className="text-xs text-[#d6ad62]">
            {filteredImages.length} {isHindi ? "चित्र" : "Photos"}
          </p>
        </div>

        {/* GALLERY GRID */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredImages.map((item, index) => (
            <button
              type="button"
              key={item.src}
              onClick={() => setSelectedImage(index)}
              aria-label={
                isHindi
                  ? `${item.hindiTitle} का चित्र देखें`
                  : `View ${item.title}`
              }
              className="group overflow-hidden rounded-3xl border border-[#d6ad62]/20 bg-[#21170f] text-left shadow-lg shadow-black/10 transition duration-500 hover:-translate-y-1 hover:border-[#d6ad62]/60 hover:shadow-xl hover:shadow-black/30"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[#17100a]">

                {/* IMAGE */}
                <img
                  src={item.src}
                  alt={isHindi ? item.hindiTitle : item.title}
                  loading="lazy"
                  className="h-full w-full object-contain p-2 transition duration-700 group-hover:scale-105"
                />

                {/* IMAGE OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#100904] via-[#100904]/10 to-transparent opacity-90 transition duration-500 group-hover:opacity-100" />

                {/* TOP BADGE */}
                <div className="absolute left-4 top-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d6ad62]/30 bg-[#100904]/75 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#e6c27d] backdrop-blur-md">
                    <Sparkles size={11} />
                    {isHindi ? item.hindiCategory : item.category}
                  </span>
                </div>

                {/* VIEW ICON */}
                <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#d6ad62]/40 bg-[#100904]/70 text-[#e6c27d] opacity-0 backdrop-blur-md transition duration-300 group-hover:opacity-100">
                  <ArrowUpRight size={17} />
                </div>

                {/* BOTTOM DETAILS */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="mb-3 h-px w-10 bg-[#d6ad62] transition-all duration-500 group-hover:w-20" />

                  <h3 className="font-[var(--font-playfair)] text-xl font-bold text-[#f3e4ca]">
                    {isHindi ? item.hindiTitle : item.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-xs leading-6 text-[#c9b99f]">
                    {isHindi
                      ? item.hindiDescription
                      : item.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#d6ad62]">
                      {isHindi ? "दर्शन करें" : "VIEW IMAGE"}
                    </span>

                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d6ad62]/40 text-[#e6c27d] transition duration-300 group-hover:bg-[#d6ad62] group-hover:text-[#21170f]">
                      <ArrowUpRight size={15} />
                    </span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* CTA SECTION */}
        <div className="relative mt-20 overflow-hidden rounded-[2rem] border border-[#d6ad62]/25 bg-gradient-to-r from-[#2a1c10] via-[#21170f] to-[#17100a] px-6 py-12 text-center shadow-xl sm:px-10 sm:py-14">

          <div className="absolute -left-16 -top-16 h-48 w-48 rounded-full bg-[#d6ad62]/10 blur-3xl" />
          <div className="absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-[#d6ad62]/10 blur-3xl" />

          <div className="relative">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#d6ad62]/30 bg-[#d6ad62]/10">
              <Flower2 size={27} className="text-[#d6ad62]" />
            </div>

            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#d6ad62]">
              {isHindi ? "भक्ति और श्रद्धा" : "FAITH & DEVOTION"}
            </p>

            <h2 className="mt-4 font-[var(--font-playfair)] text-2xl font-bold text-[#f3e4ca] sm:text-3xl">
              {isHindi
                ? "भक्ति और श्रद्धा का अनुभव करें"
                : "Explore the Path of Devotion"}
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#b9a88f]">
              {isHindi
                ? "माँ बगलामुखी की पूजा एवं हवन के बारे में अधिक जानकारी प्राप्त करें।"
                : "Learn more about Maa Baglamukhi pooja and traditional havan services."}
            </p>

            <Link
              href="/pooja-havan"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#d6ad62] to-[#f0d18e] px-7 py-3.5 text-sm font-bold text-[#21170f] shadow-lg shadow-[#d6ad62]/10 transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              {isHindi ? "पूजा सेवाएँ देखें" : "Explore Pooja Services"}
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* IMAGE LIGHTBOX */}
      {activeImage && selectedImage !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-md sm:p-8"
          onClick={closePreview}
          role="presentation"
        >
          {/* CLOSE BUTTON */}
          <button
            type="button"
            aria-label="Close image"
            onClick={closePreview}
            className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#d6ad62]/40 bg-[#21170f] text-[#e6c27d] transition hover:bg-[#d6ad62] hover:text-[#21170f] sm:right-7 sm:top-7"
          >
            <X size={22} />
          </button>

          {/* PREVIOUS BUTTON */}
          {filteredImages.length > 1 && (
            <button
              type="button"
              aria-label="Previous image"
              onClick={(event) => {
                event.stopPropagation();
                showPrevious();
              }}
              className="absolute left-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#d6ad62]/40 bg-[#21170f]/90 text-[#e6c27d] transition hover:bg-[#d6ad62] hover:text-[#21170f] sm:left-6 sm:h-12 sm:w-12"
            >
              <ChevronLeft size={25} />
            </button>
          )}

          {/* IMAGE CONTENT */}
          <div
            className="flex max-h-[90vh] max-w-5xl flex-col items-center"
            onClick={(event) => event.stopPropagation()}
            role="presentation"
          >
            <div className="overflow-hidden rounded-2xl border border-[#d6ad62]/30 bg-[#17100a] p-1 shadow-2xl shadow-black/50">
              <img
                src={activeImage.src}
                alt={activeImage.title}
                className="max-h-[72vh] max-w-full rounded-xl object-contain"
              />
            </div>

            <div className="mt-5 text-center">
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#d6ad62]">
                {isHindi
                  ? activeImage.hindiCategory
                  : activeImage.category}
              </p>

              <h3 className="mt-2 font-[var(--font-playfair)] text-xl font-bold text-[#f3e4ca] sm:text-2xl">
                {isHindi
                  ? activeImage.hindiTitle
                  : activeImage.title}
              </h3>

              <p className="mt-2 text-xs text-[#b9a88f]">
                {selectedImage + 1} / {filteredImages.length}
              </p>
            </div>
          </div>

          {/* NEXT BUTTON */}
          {filteredImages.length > 1 && (
            <button
              type="button"
              aria-label="Next image"
              onClick={(event) => {
                event.stopPropagation();
                showNext();
              }}
              className="absolute right-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#d6ad62]/40 bg-[#21170f]/90 text-[#e6c27d] transition hover:bg-[#d6ad62] hover:text-[#21170f] sm:right-6 sm:h-12 sm:w-12"
            >
              <ChevronRight size={25} />
            </button>
          )}
        </div>
      )}

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
