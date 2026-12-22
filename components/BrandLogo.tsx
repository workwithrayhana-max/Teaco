import Image from "next/image";

interface BrandLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md";
}

export default function BrandLogo({
  variant = "dark",
  size = "md",
}: BrandLogoProps) {
  const textColor =
    variant === "light" ? "text-[#FFFDF9]" : "text-[#481619]";
  const subColor =
    variant === "light" ? "text-[#D9A34A]" : "text-[#741F24]";
  const emblemSize = size === "sm" ? 44 : 52;

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <Image
        src="/logo/fico-logo.svg"
        alt="Fico Tea emblem"
        width={emblemSize}
        height={Math.round(emblemSize * 0.67)}
        className="h-auto w-auto shrink-0 drop-shadow-sm"
        priority
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-xl sm:text-[22px] font-bold tracking-tight ${textColor}`}
        >
          Fico Tea
        </span>
        <span
          className={`mt-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] ${subColor}`}
        >
          Samovar Blend
        </span>
      </span>
    </span>
  );
}
