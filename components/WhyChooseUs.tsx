import { Building2, CupSoda, Handshake, Layers } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const FEATURE_BLOCKS = [
  {
    icon: CupSoda,
    title: "Traditional Tea Blend",
    description: "A traditional Samovar black tea offering.",
  },
  {
    icon: Building2,
    title: "Business-Focused Supply",
    description:
      "A product presented for restaurants, cafeterias, hotels, and retailers.",
  },
  {
    icon: Layers,
    title: "Multiple Business Opportunities",
    description:
      "Suitable for different food service and retail business categories.",
  },
  {
    icon: Handshake,
    title: "Customer-Focused Approach",
    description:
      "We welcome business enquiries and wholesale supply discussions.",
  },
] as const;

export default function WhyChooseUs() {
  return (
    <section
      id="why-fico-tea"
      className="relative overflow-hidden bg-[#481619] py-18 sm:py-24 lg:py-28 text-[#F8F0E5]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_15%,rgba(169,54,50,0.4),transparent_50%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D9A34A]">
              WHY FICO TEA
            </p>
            <h2 className="mt-4 font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-[#FFFDF9] sm:text-4xl lg:text-[44px]">
              Why Make Fico Tea Your Business Choice?
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURE_BLOCKS.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="group rounded-[24px] border border-[#D9A34A]/20 bg-[#741F24]/55 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#D9A34A]/50 hover:bg-[#741F24]/80"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D9A34A]/35 bg-[#481619]/75 text-[#D9A34A] transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 font-serif text-xl font-semibold text-[#FFFDF9]">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#F8F0E5]/82">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
