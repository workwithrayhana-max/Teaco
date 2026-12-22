"use client";

import WhatsAppIcon from "./WhatsAppIcon";
import { WHATSAPP_MESSAGES, getWhatsAppUrl } from "@/lib/config";

export default function WhatsAppButton() {
  const href = getWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <div className="fixed bottom-5 right-5 z-50 sm:bottom-6 sm:right-6">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire with Fico Tea on WhatsApp"
        className="group relative flex items-center gap-2.5 rounded-full border border-[#D9A34A]/60 bg-[#25D366] p-3.5 sm:px-4 sm:py-3 text-white shadow-xl shadow-black/25 transition-all duration-300 hover:scale-105 hover:bg-[#20bd5a] focus-visible:outline-2 focus-visible:outline-[#D9A34A]"
      >
        <WhatsAppIcon className="h-6 w-6 shrink-0 text-white" />
        <span className="hidden sm:inline-block text-sm font-semibold tracking-tight text-white pr-0.5">
          WhatsApp Us
        </span>
      </a>
    </div>
  );
}
