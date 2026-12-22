import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

export default function BrandIntroduction() {
  return (
    <section
      id="about"
      className="bg-[#F8F0E5] py-18 sm:py-24 lg:py-28 text-[#29201E]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Editorial Lifestyle Photography */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-[28px] border border-[#741F24]/12 bg-[#FFFDF9] p-2.5 shadow-md shadow-[#481619]/5">
                <div className="relative aspect-[3/4] sm:aspect-[4/4.6] overflow-hidden rounded-[22px]">
                  <Image
                    src="/images/brand-intro-tea.jpg"
                    alt="Traditional brass samovar beside a glass teacup of rich amber black tea, loose tea powder, and green tea leaves"
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>

            {/* Brand Story & Editorial Copy */}
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#741F24]">
                INTRODUCING FICO TEA
              </p>

              <h2 className="mt-4 font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-[#481619] sm:text-4xl lg:text-[44px]">
                More Than Tea. A Tradition in Every Cup.
              </h2>

              <div
                aria-hidden="true"
                className="mt-6 h-[2px] w-16 bg-[#D9A34A]"
              />

              <p className="mt-6 text-base leading-relaxed text-[#29201E]/85 sm:text-lg">
                Fico Tea brings the familiar richness of traditional black tea
                to businesses that serve tea lovers every day. Our traditional
                Samovar tea powder is presented for restaurants, cafeterias, tea
                shops, hotels, supermarkets, and retail businesses looking for a
                dependable tea product.
              </p>

              <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#741F24]/12 bg-[#FFFDF9] p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#315C3B]">
                    Traditional Character
                  </p>
                  <p className="mt-1.5 font-serif text-lg font-semibold text-[#481619]">
                    Samovar Tea Blend
                  </p>
                  <p className="mt-1 text-sm text-[#29201E]/75">
                    Prepared for everyday commercial and retail tea needs.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#741F24]/12 bg-[#FFFDF9] p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#741F24]">
                    Business Focus
                  </p>
                  <p className="mt-1.5 font-serif text-lg font-semibold text-[#481619]">
                    Kerala &amp; UAE Markets
                  </p>
                  <p className="mt-1 text-sm text-[#29201E]/75">
                    Welcoming direct trade and wholesale supply enquiries.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
