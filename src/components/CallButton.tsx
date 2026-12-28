"use client";

import { Phone } from "lucide-react";

export default function CallButton() {
  return (
    <a
      href="tel:+918878632431"
      aria-label="Call 8878632431"
      title="Call Now"
      className="fixed bottom-[96px] right-5 z-[99999] flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-[#b88722] text-white shadow-2xl transition-all duration-300 hover:scale-110 hover:bg-[#d6ad62]"
      style={{
        position: "fixed",
        bottom: "96px",
        right: "20px",
        zIndex: 99999,
      }}
    >
      <Phone size={26} strokeWidth={2.5} />
    </a>
  );
}