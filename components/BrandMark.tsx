import Image from "next/image";

export function BrandMark({
  variant = "dark",
  size = "md",
  priority = false,
  header = false,
}: {
  variant?: "dark" | "light";
  size?: "sm" | "md";
  priority?: boolean;
  header?: boolean;
}) {
  const mark = header
    ? "h-8 w-8 min-[769px]:h-8 min-[769px]:w-8 xl:h-9 xl:w-9 2xl:h-11 2xl:w-11"
    : size === "sm"
      ? "h-9 w-9 md:h-10 md:w-10"
      : "h-9 w-9 md:h-11 md:w-11";
  const title = header
    ? "text-[11px] min-[769px]:text-[11px] lg:text-[12px] xl:text-[13px] 2xl:text-[15px]"
    : size === "sm"
      ? "text-[12px] md:text-[13px]"
      : "text-[12px] sm:text-[14px] md:text-[15px]";

  return (
    <span className={`flex min-w-0 items-center ${header ? "gap-1.5 xl:gap-2 2xl:gap-2.5" : "gap-2 md:gap-2.5"}`}>
      <Image
        src="/mark.png"
        alt="Ads House logo"
        width={88}
        height={88}
        className={`${mark} shrink-0 object-contain`}
        priority={priority}
      />
      <span className={`min-w-0 leading-none ${header ? "min-[769px]:hidden lg:block" : ""}`}>
        <span
          className={`block truncate font-extrabold tracking-[0.12em] md:tracking-[0.14em] ${title} ${
            variant === "light" ? "text-[#e8d5a3]" : "text-sky"
          }`}
        >
          ADS HOUSE
        </span>
        <span
          className={`mt-1 hidden text-[8px] font-semibold tracking-[0.18em] md:text-[9px] md:tracking-[0.22em] ${
            header ? "lg:block" : "sm:block"
          } ${variant === "light" ? "text-[#e8d5a3]/70" : "text-[#e8d5a3]/75"}`}
        >
          GROWTH. BY DESIGN.
        </span>
      </span>
    </span>
  );
}
