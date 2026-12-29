
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Loader2,
  RefreshCw,
  X,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Images,
  Film,
  Play,
  Grid3X3,
  AlertCircle,
} from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useLanguage } from "@/context/LanguageContext";

type GalleryFile = {
  id: string;
  publicId?: string;
  name?: string;
  url: string;
  resourceType: "image" | "video";
};

type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  type: "image" | "video";
};

type GalleryTab = "all" | "images" | "videos";

const staticImages: GalleryItem[] = [
  { id: "baglamukhi", src: "/images/baglamukhi.jpg", alt: "Maa Baglamukhi", type: "image" },
  { id: "kali", src: "/images/kali.jpg", alt: "Maa Kali", type: "image" },
  { id: "tara", src: "/images/tara.jpg", alt: "Maa Tara", type: "image" },
  { id: "tripura", src: "/images/tripura-sundari.jpg", alt: "Maa Tripura Sundari", type: "image" },
  { id: "bhuvaneshwari", src: "/images/bhuvaneshwari.jpg", alt: "Maa Bhuvaneshwari", type: "image" },
  { id: "bhairavi", src: "/images/bhairavi.jpg", alt: "Maa Bhairavi", type: "image" },
  { id: "chhinnamasta", src: "/images/chhinnamasta.jpg", alt: "Maa Chhinnamasta", type: "image" },
  { id: "dhumavati", src: "/images/dhumavati.jpg", alt: "Maa Dhumavati", type: "image" },
  { id: "temple", src: "/images/temple-bg.jpg", alt: "Baglamukhi Temple", type: "image" },
  { id: "havan", src: "/images/pooja-havan-bg.jpg", alt: "Pooja and Havan", type: "image" },
];

const translations = {
  hi: {
    subtitle: "दिव्य झलकियां",
    title: "हमारी गैलरी",
    description: "माँ बगलामुखी की दिव्य तस्वीरें एवं वीडियो",
    refresh: "गैलरी रिफ्रेश करें",
    totalFiles: "कुल फाइलें",
    images: "तस्वीरें",
    videos: "वीडियो",
    all: "सभी फाइलें",
    showing: "दिखाई जा रही फाइलें",
    loading: "गैलरी लोड हो रही है...",
    error: "गैलरी की फाइलें लोड नहीं हो सकीं। कृपया दोबारा प्रयास करें।",
    retry: "दोबारा प्रयास करें",
    emptyTitle: "कोई फाइल उपलब्ध नहीं है",
    emptyDescription: "इस श्रेणी में अभी कोई फाइल उपलब्ध नहीं है। कृपया बाद में देखें।",
    viewAll: "सभी फाइलें देखें",
    close: "बंद करें",
    previous: "पिछली फाइल",
    next: "अगली फाइल",
    image: "तस्वीर",
    video: "वीडियो",
  },
  en: {
    subtitle: "DIVINE MOMENTS",
    title: "Our Gallery",
    description: "Divine Images & Sacred Videos",
    refresh: "Refresh Gallery",
    totalFiles: "Total Files",
    images: "Images",
    videos: "Videos",
    all: "All Files",
    showing: "Showing files",
    loading: "Loading gallery...",
    error: "Unable to load gallery files. Please try again.",
    retry: "Try Again",
    emptyTitle: "No Files Available",
    emptyDescription: "No files are currently available in this category. Please check again later.",
    viewAll: "View All Files",
    close: "Close preview",
    previous: "Previous file",
    next: "Next file",
    image: "Image",
    video: "Video",
  },
};

export default function GalleryPage() {
  const { lang } = useLanguage();
  const t = translations[lang === "hi" ? "hi" : "en"];

  const [uploadedFiles, setUploadedFiles] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState<GalleryTab>("all");
  const [selectedItem, setSelectedItem] = useState<number | null>(null);

  const allItems = useMemo(
    () => [...uploadedFiles, ...staticImages],
    [uploadedFiles]
  );

  const filteredItems = useMemo(() => {
    if (activeTab === "images") return allItems.filter((item) => item.type === "image");
    if (activeTab === "videos") return allItems.filter((item) => item.type === "video");
    return allItems;
  }, [allItems, activeTab]);

  const activeItem = selectedItem !== null ? filteredItems[selectedItem] : null;

  const imageCount = allItems.filter((item) => item.type === "image").length;
  const videoCount = allItems.filter((item) => item.type === "video").length;

  const loadGallery = useCallback(async (showLoader = true) => {
    try {
      if (showLoader) setLoading(true);
      else setRefreshing(true);

      setError("");

      const response = await fetch("/api/gallery", {
        method: "GET",
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error("Gallery loading failed");
      }

      const files: GalleryFile[] = Array.isArray(data.files) ? data.files : [];

      const formattedFiles: GalleryItem[] = files
        .filter(
          (file) =>
            file.url &&
            (file.resourceType === "image" || file.resourceType === "video")
        )
        .map((file) => ({
          id: file.publicId || file.id,
          src: file.url,
          alt: file.name || "Gallery Media",
          type: file.resourceType,
        }));

      setUploadedFiles(formattedFiles);
    } catch (err) {
      console.error("Gallery error:", err);
      setError("gallery-error");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadGallery();
  }, [loadGallery]);

  const changeTab = (tab: GalleryTab) => {
    setSelectedItem(null);
    setActiveTab(tab);
  };

  const closePreview = useCallback(() => {
    setSelectedItem(null);
  }, []);

  const showPrevious = useCallback(() => {
    setSelectedItem((current) => {
      if (current === null || filteredItems.length <= 1) return current;
      return (current - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setSelectedItem((current) => {
      if (current === null || filteredItems.length <= 1) return current;
      return (current + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (selectedItem === null) return;
      if (event.key === "Escape") closePreview();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedItem, closePreview, showPrevious, showNext]);

  return (
    <main
      lang={lang}
      className="min-h-screen overflow-hidden bg-[#100904] text-[#f3e4ca]"
    >
      <Header />

      {/* Compact Gallery Header */}
      <section className="border-b border-[#d6ad62]/15 bg-gradient-to-b from-[#21170f] to-[#100904]">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-7 sm:py-8 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#d6ad62]/30 bg-[#d6ad62]/10 text-[#e6c27d]">
                <Images size={23} />
              </div>

              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#d6ad62]">
                  {t.subtitle}
                </p>
                <h1 className="mt-1 text-xl font-bold tracking-tight text-[#fff0d1] sm:text-3xl">
                  {t.title}
                </h1>
                <p className="mt-1 text-[11px] text-[#b8a58c] sm:text-xs">
                  {t.description}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => loadGallery(false)}
              disabled={refreshing}
              className="flex h-9 w-fit items-center gap-2 rounded-full border border-[#d6ad62]/30 bg-[#21170f] px-3.5 text-[11px] font-semibold text-[#e6c27d] transition hover:bg-[#d6ad62] hover:text-[#21170f] disabled:opacity-50"
            >
              <RefreshCw size={14} className={refreshing ? "animate-spin" : ""} />
              {t.refresh}
            </button>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <div className="flex items-center gap-2 rounded-lg border border-[#d6ad62]/20 bg-[#21170f]/80 px-3 py-1.5">
              <Images size={13} className="text-[#d6ad62]" />
              <span className="text-[10px] text-[#e6d2b0]">{allItems.length} {t.totalFiles}</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-[#d6ad62]/20 bg-[#21170f]/80 px-3 py-1.5">
              <ImageIcon size={13} className="text-[#d6ad62]" />
              <span className="text-[10px] text-[#e6d2b0]">{imageCount} {t.images}</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-[#d6ad62]/20 bg-[#21170f]/80 px-3 py-1.5">
              <Film size={13} className="text-[#d6ad62]" />
              <span className="text-[10px] text-[#e6d2b0]">{videoCount} {t.videos}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Content */}
      <section className="mx-auto min-h-[65vh] max-w-7xl px-3 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {([
              { id: "all", label: t.all, icon: <Grid3X3 size={14} /> },
              { id: "images", label: t.images, icon: <ImageIcon size={14} /> },
              { id: "videos", label: t.videos, icon: <Film size={14} /> },
            ] as const).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => changeTab(tab.id)}
                className={`flex items-center gap-1.5 rounded-full px-3 py-2 text-[10px] font-semibold transition sm:px-4 sm:text-xs ${
                  activeTab === tab.id
                    ? "bg-[#d6ad62] text-[#21170f]"
                    : "border border-[#d6ad62]/25 bg-[#21170f] text-[#e6c27d] hover:border-[#d6ad62]/60"
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          <p className="text-[10px] text-[#a99578] sm:text-xs">
            {t.showing} {filteredItems.length}
          </p>
        </div>

        {loading && (
          <div className="flex min-h-72 flex-col items-center justify-center gap-3">
            <Loader2 size={32} className="animate-spin text-[#d6ad62]" />
            <p className="text-xs text-[#b8a58c]">{t.loading}</p>
          </div>
        )}

        {!loading && error && (
          <div className="flex min-h-72 flex-col items-center justify-center gap-4 text-center">
            <AlertCircle size={35} className="text-red-400" />
            <p className="max-w-md text-sm text-red-300">{t.error}</p>
            <button
              type="button"
              onClick={() => loadGallery()}
              className="rounded-full bg-[#d6ad62] px-6 py-2.5 text-sm font-semibold text-[#21170f] transition hover:bg-[#edc77e]"
            >
              {t.retry}
            </button>
          </div>
        )}

        {!loading && !error && filteredItems.length === 0 && (
          <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-[#d6ad62]/30 bg-[#21170f]/50 px-5 text-center">
            <Images size={42} className="text-[#d6ad62]" />
            <h2 className="mt-4 text-lg font-semibold text-[#fff0d1]">{t.emptyTitle}</h2>
            <p className="mt-2 max-w-sm text-xs leading-6 text-[#b8a58c]">{t.emptyDescription}</p>
            <button
              type="button"
              onClick={() => changeTab("all")}
              className="mt-5 rounded-full border border-[#d6ad62]/40 px-5 py-2 text-xs font-semibold text-[#e6c27d] hover:bg-[#d6ad62] hover:text-[#21170f]"
            >
              {t.viewAll}
            </button>
          </div>
        )}

        {/* Smaller Uniform Gallery Cards */}
        {!loading && !error && filteredItems.length > 0 && (
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3 md:grid-cols-4 md:gap-4 lg:grid-cols-5 lg:gap-5">
            {filteredItems.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedItem(index)}
                aria-label={`${item.type === "image" ? t.image : t.video}: ${item.alt}`}
                className="group relative w-full overflow-hidden rounded-lg border border-[#d6ad62]/25 bg-[#21170f] p-1 text-left shadow-md shadow-black/20 transition duration-300 hover:-translate-y-1 hover:border-[#d6ad62]/70 hover:shadow-xl"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md bg-[#17100a]">
                  {item.type === "image" ? (
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <>
                      <video
                        src={item.src}
                        muted
                        playsInline
                        preload="metadata"
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition group-hover:bg-black/35">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/50 bg-black/55 text-white shadow-lg backdrop-blur-sm transition group-hover:scale-110 sm:h-11 sm:w-11">
                          <Play size={17} fill="currentColor" />
                        </span>
                      </div>
                      <span className="absolute bottom-1.5 right-1.5 rounded bg-black/70 px-1.5 py-0.5 text-[8px] font-bold uppercase text-white">
                        {t.video}
                      </span>
                    </>
                  )}

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/5 opacity-80" />
                  <div className="absolute left-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-md border border-white/20 bg-black/45 text-white backdrop-blur-sm">
                    {item.type === "image" ? <ImageIcon size={12} /> : <Film size={12} />}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Full Screen Preview */}
      {activeItem && selectedItem !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-3 backdrop-blur-sm sm:p-7"
          onClick={closePreview}
          role="presentation"
        >
          <button
            type="button"
            onClick={closePreview}
            aria-label={t.close}
            className="absolute right-4 top-4 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-[#d6ad62]/40 bg-[#21170f] text-[#e6c27d] transition hover:bg-[#d6ad62] hover:text-[#21170f]"
          >
            <X size={22} />
          </button>

          {filteredItems.length > 1 && (
            <button
              type="button"
              aria-label={t.previous}
              onClick={(event) => {
                event.stopPropagation();
                showPrevious();
              }}
              className="absolute left-2 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#d6ad62]/40 bg-[#21170f]/90 text-[#e6c27d] hover:bg-[#d6ad62] hover:text-[#21170f] sm:left-6 sm:h-12 sm:w-12"
            >
              <ChevronLeft size={25} />
            </button>
          )}

          <div
            className="flex max-h-[88vh] max-w-6xl flex-col items-center justify-center gap-4"
            onClick={(event) => event.stopPropagation()}
            role="presentation"
          >
            {activeItem.type === "image" ? (
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                className="max-h-[80vh] max-w-full rounded-xl object-contain shadow-2xl"
              />
            ) : (
              <video
                key={activeItem.id}
                src={activeItem.src}
                controls
                autoPlay
                playsInline
                className="max-h-[80vh] max-w-full rounded-xl bg-black shadow-2xl"
              />
            )}

            <div className="rounded-full border border-[#d6ad62]/30 bg-[#21170f] px-5 py-2">
              <p className="text-center text-xs font-medium text-[#e6c27d]">{activeItem.alt}</p>
              <p className="mt-1 text-center text-[10px] text-[#a99578]">
                {selectedItem + 1} / {filteredItems.length}
              </p>
            </div>
          </div>

          {filteredItems.length > 1 && (
            <button
              type="button"
              aria-label={t.next}
              onClick={(event) => {
                event.stopPropagation();
                showNext();
              }}
              className="absolute right-2 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#d6ad62]/40 bg-[#21170f]/90 text-[#e6c27d] hover:bg-[#d6ad62] hover:text-[#21170f] sm:right-6 sm:h-12 sm:w-12"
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
