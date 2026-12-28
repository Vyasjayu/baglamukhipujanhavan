
"use client";

import { Phone } from "lucide-react";

export default function CallButton() {
  const phoneNumber = "8878632431";

  return (
    <a
      href={`tel:+91${phoneNumber}`}
      aria-label="Call 8878632431"
      title="Call Now"
      className="fixed bottom-6 left-5 z-[9999] flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-[#b88722] text-white shadow-[0_8px_30px_rgba(0,0,0,0.6)] transition-all duration-300 hover:scale-110 hover:bg-[#d6ad62]"
    >
      <Phone size={26} strokeWidth={2.5} />
    </a>
  );
}
