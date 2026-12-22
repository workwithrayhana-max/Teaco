import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

export default function TeaExperience() {
  return (
    <section
      aria-label="Fico Tea Experience"
      className="relative overflow-hidden bg-[#481619]"
    >
      <div className="relative min-h-[420px] sm:min-h-[500px] lg:min-h-[560px] w-full flex items-center justify-center">
        <Image
          src="/images/tea-experience-banner.jpg"
          alt="Steaming freshly brewed amber black tea in a traditional glass with fresh green tea leaves"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Subtle Burgundy Editorial Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#481619]/82 via-[#741F24]/60 to-[#481619]/82"
        />

        <div className="relative z-10 mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <ScrollReveal>
            <div
              aria-hidden="true"
              className="mx-auto mb-6 h-px w-16 bg-[#D9A34A]"
            />
            <h2 className="font-serif text-3xl font-semibold leading-[1.18] tracking-tight text-[#FFFDF9] sm:text-5xl lg:text-[52px] drop-shadow-sm">
              Every Great Tea Moment Begins with a Good Blend.
            </h2>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.26em] text-[#D9A34A]">
              Fico Tea • Traditional Samovar Blend
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
