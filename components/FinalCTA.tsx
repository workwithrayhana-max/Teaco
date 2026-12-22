import { ArrowRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import WhatsAppIcon from "./WhatsAppIcon";
import { WHATSAPP_MESSAGES, getWhatsAppUrl } from "@/lib/config";

export default function FinalCTA() {
  const chatHref = getWhatsAppUrl(WHATSAPP_MESSAGES.general);
  const teamHref = getWhatsAppUrl(WHATSAPP_MESSAGES.requirements);

  return (
    <section className="relative overflow-hidden bg-[#741F24] py-20 sm:py-24 lg:py-28 text-[#FFFDF9]">
      {/* Subtle Gold Decorative Rings & Radial Warmth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(169,54,50,0.6),transparent_68%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full border border-[#D9A34A]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full border border-[#D9A34A]/20"
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <ScrollReveal>
          <div
            aria-hidden="true"
            className="mx-auto mb-6 h-px w-16 bg-[#D9A34A]"
          />

          <h2 className="font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-[#FFFDF9] sm:text-5xl">
            Let&apos;s Bring Better Tea Experiences to More People.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#F8F0E5]/90 sm:text-lg">
            Connect with Fico Tea today to discuss product enquiries, wholesale
            requirements, and business opportunities.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={chatHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#D9A34A] px-8 py-4 text-sm font-semibold text-[#481619] shadow-lg shadow-black/20 transition-all duration-200 hover:bg-[#e5b35d] hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>Chat With Us on WhatsApp</span>
            </a>

            <a
              href={teamHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#F8F0E5]/40 bg-[#481619]/40 px-8 py-4 text-sm font-semibold text-[#FFFDF9] transition-all duration-200 hover:border-[#D9A34A] hover:bg-[#481619]/75"
            >
              <span>Contact Our Team</span>
              <ArrowRight className="h-4 w-4 text-[#D9A34A]" aria-hidden="true" />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
