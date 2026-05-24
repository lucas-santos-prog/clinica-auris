import { MessageCircle } from "lucide-react";
import React from "react";

export default function WhatsappFloatButton() {
  return (
    <a
      href="https://wa.me/5500000000000"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-whatsapp text-white pl-4 pr-5 py-3.5 rounded-full shadow-2xl shadow-primary/30 hover:scale-105 transition-transform"
    >
      <span className="relative grid place-items-center">
        <span className="absolute inset-0 rounded-full bg-white/30 animate-ping" />
        <MessageCircle className="size-5 relative" />
      </span>
      <span className="text-sm font-semibold hidden sm:inline">
        Tire suas dúvidas
      </span>
    </a>
  );
}
