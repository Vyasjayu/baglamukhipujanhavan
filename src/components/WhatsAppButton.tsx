
"use client";

import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  // Apna actual WhatsApp number country code ke saath add karein.
  const whatsappNumber = "";

  const message = encodeURIComponent(
    "Namaste, mujhe Maa Baglamukhi Pooja aur Havan ke baare mein jankari chahiye."
  );

  const whatsappLink = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${message}`
    : "#";

  return (
    <a
      href={whatsappLink}
      target={whatsappNumber ? "_blank" : undefined}
      rel={whatsappNumber ? "noopener noreferrer" : undefined}
      aria-label="Contact on WhatsApp"
      onClick={(event) => {
        if (!whatsappNumber) {
          event.preventDefault();
          alert("Please add your WhatsApp number in WhatsAppButton.tsx");
        }
      }}
      className="fixed bottom-6 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-[#218c54] text-white shadow-[0_8px_30px_rgba(0,0,0,0.4)] transition hover:scale-110 hover:bg-[#187a47]"
    >
      <MessageCircle size={27} />
    </a>
  );
}
