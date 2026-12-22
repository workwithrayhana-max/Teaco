import Image from "next/image";
import { Check } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import WhatsAppIcon from "./WhatsAppIcon";
import { WHATSAPP_MESSAGES, getWhatsAppUrl } from "@/lib/config";

const PRODUCT_HIGHLIGHTS = [
  "Traditional Samovar tea blend.",
  "Rich tea colour.",
  "Suitable for business tea preparation.",
  "Designed for food service and retail supply.",
] as const;

export default function ProductSection() {
  const enquiryUrl = getWhatsAppUrl(WHATSAPP_MESSAGES.productEnquiry);

  return (
    <section
      id="product"
      className="bg-[#FFFDF9] py-18 sm:py-24 lg:py-28 text-[#29201E]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Product Details */}
            <div className="order-2 lg:order-1 lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#741F24]">
                OUR SIGNATURE PRODUCT
              </p>

              <h2 className="mt-4 font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-[#481619] sm:text-4xl lg:text-[44px]">
                Discover the Taste of Fico Black Tea
              </h2>

              <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-[#D9A34A]/50 bg-[#F8F0E5] px-4 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[#741F24]" aria-hidden="true" />
                <span className="text-sm font-semibold text-[#481619]">
                  Fico Tea – Black Tea Powder
                </span>
              </div>

              <p className="mt-5 text-base leading-relaxed text-[#29201E]/85 sm:text-lg">
                Experience the rich character of traditional black tea with Fico
                Tea. A suitable tea choice for businesses serving everyday tea
                lovers, from local tea shops to restaurants and cafeterias.
              </p>

              <ul className="mt-8 space-y-3.5" aria-label="Product highlights">
                {PRODUCT_HIGHLIGHTS.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-3.5 text-base text-[#29201E]"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#741F24] text-[#D9A34A]">
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                    </span>
                    <span className="font-medium text-[#29201E]/90">
                      {highlight}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href={enquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#741F24] px-7 py-4 text-sm font-semibold text-[#FFFDF9] shadow-md shadow-[#741F24]/20 transition-all duration-200 hover:bg-[#481619] hover:-translate-y-0.5"
                >
                  <WhatsAppIcon className="h-5 w-5 text-[#D9A34A]" />
                  <span>Enquire About This Product</span>
                </a>
              </div>
            </div>

            {/* Large Product Packaging Showcase */}
            <div className="order-1 lg:order-2 lg:col-span-6">
              <div className="relative mx-auto max-w-md lg:max-w-none rounded-[32px] border border-[#D9A34A]/35 bg-[#F8F0E5] p-6 sm:p-10 shadow-lg shadow-[#481619]/8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-10 top-6 h-px bg-gradient-to-r from-transparent via-[#D9A34A]/60 to-transparent"
                />
                <div className="relative overflow-hidden rounded-[24px] border border-[#741F24]/15 bg-[#FFFDF9] shadow-md">
                  <Image
                    src="/images/fico-tea-packet.jpg"
                    alt="Fico Tea – Black Tea Powder Traditional Blend product packaging"
                    width={828}
                    height={1010}
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 60vw, 500px"
                    className="h-auto w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  />
                </div>
                <div className="mt-5 flex items-center justify-between px-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#741F24]">
                  <span>Traditional Blend</span>
                  <span className="text-[#315C3B]">Samovar Tea Powder</span>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
