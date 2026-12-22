import Image from "next/image";
import { ArrowRight, Leaf } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { WHATSAPP_MESSAGES, getWhatsAppUrl } from "@/lib/config";

export default function Hero() {
  const whatsappUrl = getWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#481619] text-[#FFFDF9]"
    >
      {/* Subtle architectural editorial backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(169,54,50,0.52),transparent_55%),radial-gradient(circle_at_85%_70%,rgba(217,163,74,0.14),transparent_45%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 hidden h-[540px] w-[540px] -translate-y-1/2 rounded-full border border-[#D9A34A]/15 lg:block"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 xl:col-span-6">
            <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-[#D9A34A]/40 bg-[#741F24]/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F0E5]">
              <Leaf className="h-3.5 w-3.5 text-[#D9A34A]" aria-hidden="true" />
              <span>Traditional Samovar Black Tea</span>
            </div>

            <h1 className="animate-fade-up-delay-1 mt-6 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-[#FFFDF9] sm:text-5xl lg:text-[54px] xl:text-[60px]">
              Bring the Rich Taste of Traditional Tea to Every Cup.
            </h1>

            <p className="animate-fade-up-delay-2 mt-6 max-w-xl text-base leading-relaxed text-[#F8F0E5]/90 sm:text-lg">
              Discover Fico Tea&apos;s traditional Samovar black tea powder,
              crafted for tea businesses that value rich taste, quality, and
              consistency.
            </p>

            {/* Hero CTAs */}
            <div className="animate-fade-up-delay-3 mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#D9A34A] px-7 py-4 text-sm font-semibold text-[#481619] shadow-lg shadow-black/20 transition-all duration-200 hover:bg-[#e5b35d] hover:-translate-y-0.5 active:translate-y-0"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>Enquire on WhatsApp</span>
              </a>

              <a
                href="#product"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F8F0E5]/35 bg-[#741F24]/40 px-7 py-4 text-sm font-semibold text-[#FFFDF9] backdrop-blur-sm transition-all duration-200 hover:border-[#D9A34A] hover:bg-[#741F24]/75"
              >
                <span>Explore Our Product</span>
                <ArrowRight className="h-4 w-4 text-[#D9A34A]" aria-hidden="true" />
              </a>
            </div>

            {/* Market & Business Audience Cue */}
            <div className="animate-fade-up-delay-3 mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#F8F0E5]/15 pt-6 text-xs font-medium uppercase tracking-[0.14em] text-[#F8F0E5]/75">
              <span>Kerala, India &amp; UAE</span>
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#D9A34A]" />
              <span>Food Service &amp; Wholesale Supply</span>
            </div>
          </div>

          {/* Right Product Showcase Composition */}
          <div className="lg:col-span-6 xl:col-span-6">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Warm Cream & Gold Editorial Stage */}
              <div className="relative rounded-[32px] border border-[#D9A34A]/30 bg-gradient-to-br from-[#F8F0E5] via-[#F8F0E5] to-[#eddcc5] p-5 sm:p-7 shadow-2xl shadow-black/35">
                {/* Inner Burgundy Frame Accent */}
                <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-b from-[#741F24] via-[#5e191d] to-[#481619] p-4 sm:p-6">
                  <div className="grid grid-cols-12 items-end gap-3 sm:gap-4">
                    {/* Actual Uploaded Fico Tea Packet (Preserved Unaltered) */}
                    <div className="col-span-7 sm:col-span-7">
                      <div className="relative overflow-hidden rounded-2xl border border-[#D9A34A]/35 bg-[#F8F0E5] shadow-xl">
                        <Image
                          src="/images/fico-tea-packet.jpg"
                          alt="Fico Tea Black Tea Powder Traditional Blend 3Kg packaging"
                          width={828}
                          height={1010}
                          priority
                          sizes="(max-width: 640px) 58vw, (max-width: 1024px) 40vw, 320px"
                          className="h-auto w-full object-cover"
                        />
                      </div>
                    </div>

                    {/* Brewed Amber Tea Cup & Tea Leaves Accent */}
                    <div className="col-span-5 sm:col-span-5 flex flex-col gap-3">
                      <div className="relative aspect-square overflow-hidden rounded-2xl border border-[#D9A34A]/35 shadow-lg">
                        <Image
                          src="/images/hero-brewed-tea.jpg"
                          alt="Freshly brewed amber black tea in a clear glass teacup with green tea leaves"
                          fill
                          priority
                          sizes="(max-width: 640px) 38vw, (max-width: 1024px) 25vw, 220px"
                          className="object-cover"
                        />
                      </div>

                      <div className="rounded-2xl border border-[#D9A34A]/25 bg-[#481619]/90 p-3.5 text-left">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D9A34A]">
                          Signature Blend
                        </p>
                        <p className="mt-1 font-serif text-sm font-medium leading-snug text-[#FFFDF9]">
                          Black Tea Powder
                        </p>
                        <p className="mt-0.5 text-xs text-[#F8F0E5]/75">
                          Traditional Samovar
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
