
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Loader2,
  RefreshCw,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

type GalleryImage = {
  id: string;
  src: string;
  alt: string;
};

type ApiGalleryFile = {
  id: string;
  publicId: string;
  name: string;
  url: string;
  resourceType: "image" | "video";
};

const staticImages: GalleryImage[] = [
  {
    id: "baglamukhi",
    src: "/images/baglamukhi.jpg",
    alt: "Maa Baglamukhi",
  },
  {
    id: "kali",
    src: "/images/kali.jpg",
    alt: "Maa Kali",
  },
  {
    id: "tara",
    src: "/images/tara.jpg",
    alt: "Maa Tara",
  },
  {
    id: "tripura",
    src: "/images/tripura-sundari.jpg",
    alt: "Maa Tripura Sundari",
  },
  {
    id: "bhuvaneshwari",
    src: "/images/bhuvaneshwari.jpg",
    alt: "Maa Bhuvaneshwari",
  },
  {
    id: "bhairavi",
    src: "/images/bhairavi.jpg",
    alt: "Maa Bhairavi",
  },
  {
    id: "chhinnamasta",
    src: "/images/chhinnamasta.jpg",
    alt: "Maa Chhinnamasta",
  },
  {
    id: "dhumavati",
    src: "/images/dhumavati.jpg",
    alt: "Maa Dhumavati",
  },
  {
    id: "temple",
    src: "/images/temple-bg.jpg",
    alt: "Baglamukhi Temple",
  },
  {
    id: "havan",
    src: "/images/pooja-havan-bg.jpg",
    alt: "Pooja and Havan",
  },
];

export default function GalleryPage() {
  const [uploadedImages, setUploadedImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const images = useMemo(
    () => [...uploadedImages, ...staticImages],
    [uploadedImages]
  );

  const loadGallery = useCallback(async (showLoader = true) => {
    try {
      if (showLoader) {
        setLoading(true);
      } else {
        setRefreshing(true);
      }

      setError("");

      const response = await fetch("/api/gallery", {
        method: "GET",
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error("Gallery loading failed");
      }

      const files: ApiGalleryFile[] = Array.isArray(data.files)
        ? data.files
        : [];

      const galleryImages = files
        .filter(
          (file) => file.url && file.resourceType === "image"
        )
        .map((file) => ({
          id: file.publicId || file.id,
          src: file.url,
          alt: file.name || "Gallery Image",
        }));

      setUploadedImages(galleryImages);
    } catch (err) {
      console.error("Gallery error:", err);
      setError("Unable to load uploaded images. Please try again.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadGallery();
  }, [loadGallery]);

  const closePreview = useCallback(() => {
    setSelectedImage(null);
  }, []);

  const showPrevious = useCallback(() => {
    setSelectedImage((current) => {
      if (current === null || images.length <= 1) return current;
      return (current - 1 + images.length) % images.length;
    });
  }, [images.length]);

  const showNext = useCallback(() => {
    setSelectedImage((current) => {
      if (current === null || images.length <= 1) return current;
      return (current + 1) % images.length;
    });
  }, [images.length]);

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
  }, [selectedImage, closePreview, showPrevious, showNext]);

  const activeImage =
    selectedImage !== null ? images[selectedImage] : null;

  return (
    <main className="min-h-screen overflow-hidden bg-[#100904] text-[#f3e4ca]">
      <Header />

      <section className="mx-auto min-h-[70vh] max-w-7xl px-4 py-8 sm:px-7 sm:py-10 lg:px-8">

        {/* Refresh Button */}
        <div className="mb-6 flex justify-end">
          <button
            type="button"
            onClick={() => loadGallery(false)}
            disabled={refreshing}
            aria-label="Refresh gallery"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d6ad62]/30 bg-[#21170f] text-[#e6c27d] transition hover:bg-[#d6ad62] hover:text-[#21170f] disabled:opacity-50"
          >
            <RefreshCw
              size={17}
              className={refreshing ? "animate-spin" : ""}
            />
          </button>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex min-h-72 items-center justify-center">
            <Loader2
              size={35}
              className="animate-spin text-[#d6ad62]"
            />
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="flex min-h-60 flex-col items-center justify-center gap-4 text-center">
            <p className="text-sm text-red-300">{error}</p>

            <button
              type="button"
              onClick={() => loadGallery()}
              className="rounded-full bg-[#d6ad62] px-6 py-2.5 text-sm font-semibold text-[#21170f]"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Uniform Image Gallery */}
        {!loading && !error && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">

            {images.map((image, index) => (
              <button
                key={image.id}
                type="button"
                onClick={() => setSelectedImage(index)}
                aria-label={`View ${image.alt}`}
                className="group relative w-full overflow-hidden rounded-2xl border border-[#d6ad62]/25 bg-[#21170f] p-1.5 shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-1 hover:border-[#d6ad62]/70 hover:shadow-xl"
              >
                {/* Same Size Image Frame */}
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#17100a]">
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Subtle Overlay */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-60" />
                </div>
              </button>
            ))}

          </div>
        )}
      </section>

      {/* Full Screen Image Preview */}
      {activeImage && selectedImage !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 sm:p-8"
          onClick={closePreview}
          role="presentation"
        >
          {/* Close */}
          <button
            type="button"
            onClick={closePreview}
            aria-label="Close image"
            className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#d6ad62]/40 bg-[#21170f] text-[#e6c27d] transition hover:bg-[#d6ad62] hover:text-[#21170f]"
          >
            <X size={22} />
          </button>

          {/* Previous */}
          {images.length > 1 && (
            <button
              type="button"
              aria-label="Previous image"
              onClick={(event) => {
                event.stopPropagation();
                showPrevious();
              }}
              className="absolute left-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#d6ad62]/40 bg-[#21170f]/90 text-[#e6c27d] hover:bg-[#d6ad62] hover:text-[#21170f] sm:left-6"
            >
              <ChevronLeft size={25} />
            </button>
          )}

          {/* Preview Image */}
          <div
            className="flex max-h-[90vh] max-w-6xl items-center justify-center"
            onClick={(event) => event.stopPropagation()}
            role="presentation"
          >
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              className="max-h-[85vh] max-w-full rounded-xl object-contain"
            />
          </div>

          {/* Next */}
          {images.length > 1 && (
            <button
              type="button"
              aria-label="Next image"
              onClick={(event) => {
                event.stopPropagation();
                showNext();
              }}
              className="absolute right-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#d6ad62]/40 bg-[#21170f]/90 text-[#e6c27d] hover:bg-[#d6ad62] hover:text-[#21170f] sm:right-6"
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
