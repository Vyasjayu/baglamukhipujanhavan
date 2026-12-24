
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import {
  ArrowUpRight,
  Flower2,
  MapPin,
  Mail,
  Phone,
} from "lucide-react";

import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t border-[#d6ad62]/20 bg-[#0b0704]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-16">

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d6ad62]/40 bg-[#d6ad62]/10">
                <Flower2 size={26} className="text-[#d6ad62]" />
              </div>

              <div>
                <h2 className="font-[var(--font-playfair)] text-xl font-bold text-[#f3e4ca]">
                  Pitambara Dham
                </h2>
                <p className="text-[10px] tracking-[0.25em] text-[#d6ad62]">
                  MAA BAGLAMUKHI
                </p>
              </div>
            </Link>

            <p className="mt-6 max-w-xs text-sm leading-7 text-[#a99a83]">
              {t.footerDescription}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 font-[var(--font-playfair)] text-lg text-[#e6c27d]">
              Quick Links
            </h3>

            <div className="flex flex-col gap-4">
              {[
                { label: t.home, href: "/" },
                { label: t.about, href: "/about" },
                { label: t.mahavidya, href: "/dashamahavidya" },
                { label: t.pooja, href: "/pooja-havan" },
                { label: t.gallery, href: "/gallery" },
                { label: t.contact, href: "/contact" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-[#a99a83] transition hover:text-[#d6ad62]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-6 font-[var(--font-playfair)] text-lg text-[#e6c27d]">
              Our Services
            </h3>

            <div className="flex flex-col gap-4">
              <Link
                href="/pooja-havan"
                className="text-sm text-[#a99a83] transition hover:text-[#d6ad62]"
              >
                Pooja Services
              </Link>

              <Link
                href="/pooja-havan"
                className="text-sm text-[#a99a83] transition hover:text-[#d6ad62]"
              >
                Vedic Havan
              </Link>

              <Link
                href="/pooja-havan"
                className="text-sm text-[#a99a83] transition hover:text-[#d6ad62]"
              >
                Baglamukhi Pooja
              </Link>

              <Link
                href="/booking"
                className="text-sm text-[#a99a83] transition hover:text-[#d6ad62]"
              >
                Book a Pooja
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 font-[var(--font-playfair)] text-lg text-[#e6c27d]">
              Contact
            </h3>

            <div className="space-y-5">
              <div className="flex gap-3">
                <MapPin
                  size={19}
                  className="mt-1 shrink-0 text-[#d6ad62]"
                />
                <p className="text-sm leading-6 text-[#a99a83]">
                  Contact details and location will be updated here.
                </p>
              </div>

              <div className="flex gap-3">
                <Phone
                  size={18}
                  className="shrink-0 text-[#d6ad62]"
                />
                <p className="text-sm text-[#a99a83]">
                  Contact number to be updated
                </p>
              </div>

              <div className="flex gap-3">
                <Mail
                  size={18}
                  className="shrink-0 text-[#d6ad62]"
                />
                <p className="break-all text-sm text-[#a99a83]">
                  Email to be updated
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-[#d6ad62]/15 pt-7 text-center sm:flex-row sm:text-left">

          <p className="text-xs text-[#82745f]">
            © {currentYear ?? "2026"} Pitambara Dham. All rights reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-5 text-xs text-[#a99a83]">
            <Link
              href="/privacy-policy"
              className="transition hover:text-[#d6ad62]"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="transition hover:text-[#d6ad62]"
            >
              Terms
            </Link>

            <Link
              href="/refund-cancellation"
              className="transition hover:text-[#d6ad62]"
            >
              Refund Policy
            </Link>
          </div>

        </div>

      </div>
    </footer>
  );
}
