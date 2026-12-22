import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

interface BusinessCategory {
  title: string;
  description: string;
  image: string;
  alt: string;
}

const BUSINESS_CATEGORIES: readonly BusinessCategory[] = [
  {
    title: "Restaurants",
    description:
      "Add a familiar, traditional tea experience to your restaurant menu.",
    image: "/images/serve-restaurants.jpg",
    alt: "Warm restaurant dining room setting suited for traditional tea service",
  },
  {
    title: "Cafeterias",
    description:
      "A tea option for cafeterias serving customers throughout the day.",
    image: "/images/serve-cafeterias.jpg",
    alt: "Cafeteria counter serving freshly brewed amber black tea in clear glass cups",
  },
  {
    title: "Tea Shops",
    description:
      "Bring traditional Samovar tea to your everyday tea service.",
    image: "/images/serve-tea-shops.jpg",
    alt: "Traditional brass samovar pouring steaming black tea at a tea shop counter",
  },
  {
    title: "Hotels",
    description:
      "A tea product for hospitality businesses and hotel food service.",
    image: "/images/serve-hotels.jpg",
    alt: "Upscale hotel lounge tea service with porcelain teapot and glass teacup",
  },
  {
    title: "Supermarkets",
    description: "Explore Fico Tea for your supermarket product range.",
    image: "/images/serve-supermarkets.jpg",
    alt: "Organized supermarket retail aisle showcasing grocery products",
  },
  {
    title: "Grocery Stores",
    description: "Make Fico Tea part of your grocery retail selection.",
    image: "/images/serve-grocery.jpg",
    alt: "Neighborhood grocery store wooden shelving with pantry staples",
  },
] as const;

export default function BusinessCategories() {
  return (
    <section
      id="who-we-serve"
      className="bg-[#F8F0E5] py-18 sm:py-24 lg:py-28 text-[#29201E]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#741F24]">
              BUSINESS SOLUTIONS
            </p>
            <h2 className="mt-4 font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-[#481619] sm:text-4xl lg:text-[44px]">
              Made for Businesses That Serve Tea Every Day.
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {BUSINESS_CATEGORIES.map((category) => (
              <article
                key={category.title}
                className="group overflow-hidden rounded-[24px] border border-[#741F24]/10 bg-[#FFFDF9] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#481619]/10"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#481619]/5">
                  <Image
                    src={category.image}
                    alt={category.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#481619]/25 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-30"
                  />
                </div>

                <div className="p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif text-xl font-semibold text-[#481619]">
                      {category.title}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-6 rounded-full bg-[#D9A34A] transition-all duration-300 group-hover:w-10"
                    />
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#29201E]/80 sm:text-[15px]">
                    {category.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
