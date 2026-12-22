import { ArrowUpRight, MapPin } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import WhatsAppIcon from "./WhatsAppIcon";
import { WHATSAPP_MESSAGES, getWhatsAppUrl } from "@/lib/config";

const MARKET_CARDS = [
  {
    region: "KERALA, INDIA",
    description:
      "Connect with us for business and wholesale enquiries across Kerala.",
    href: getWhatsAppUrl(WHATSAPP_MESSAGES.keralaEnquiry),
    ctaLabel: "Enquire for Kerala",
  },
  {
    region: "UNITED ARAB EMIRATES",
    description:
      "Explore business opportunities and tea supply enquiries in the UAE.",
    href: getWhatsAppUrl(WHATSAPP_MESSAGES.uaeEnquiry),
    ctaLabel: "Enquire for UAE",
  },
] as const;

export default function BusinessEnquiry() {
  const discussHref = getWhatsAppUrl(WHATSAPP_MESSAGES.requirements);

  return (
    <section
      id="contact"
      className="bg-[#FFFDF9] py-18 sm:py-24 lg:py-28 text-[#29201E]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#741F24]">
              KERALA &amp; UAE ENQUIRIES
            </p>
            <h2 className="mt-4 font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-[#481619] sm:text-4xl lg:text-[44px]">
              Looking for a Tea Supply Partner for Your Business?
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#29201E]/85 sm:text-lg">
              Whether you run a tea shop, restaurant, cafeteria, hotel,
              supermarket, or grocery business in Kerala or the UAE, connect with
              Fico Tea to discuss your business requirements and wholesale
              enquiries.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {MARKET_CARDS.map((card) => (
              <div
                key={card.region}
                className="flex flex-col justify-between rounded-[28px] border border-[#741F24]/15 bg-[#F8F0E5] p-8 sm:p-10 transition-all duration-300 hover:border-[#D9A34A] hover:shadow-md hover:shadow-[#481619]/8"
              >
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#741F24] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FFFDF9]">
                    <MapPin className="h-3.5 w-3.5 text-[#D9A34A]" aria-hidden="true" />
                    <span>{card.region}</span>
                  </div>

                  <h3 className="mt-6 font-serif text-2xl font-semibold text-[#481619]">
                    {card.region === "KERALA, INDIA"
                      ? "Kerala Business & Wholesale Enquiries"
                      : "UAE Business & Supply Enquiries"}
                  </h3>

                  <p className="mt-3 text-base leading-relaxed text-[#29201E]/85">
                    {card.description}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-[#741F24]/12">
                  <a
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#741F24] transition-colors hover:text-[#481619]"
                  >
                    <span>{card.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#D9A34A]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a
              href={discussHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#D9A34A] px-8 py-4 text-sm font-semibold text-[#481619] shadow-md shadow-[#D9A34A]/20 transition-all duration-200 hover:bg-[#e5b35d] hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>Discuss Your Requirements</span>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
