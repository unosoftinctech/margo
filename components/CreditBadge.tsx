"use client";

import { MotionText } from "./MotionText";

interface CreditBadgeProps {
  variant?: "home" | "default";
}

export function CreditBadge({ variant = "default" }: CreditBadgeProps) {
  const label =
    variant === "home"
      ? "Design with ❤︎ FTC Studio"
      : "Design with ❤︎ FutureThings";
  const href =
    variant === "home"
      ? "https://www.framer.com/@future-things/?tab=templates"
      : "https://future-things.co/";

  return (
    <div className="absolute bottom-[12px] min-[1280px]:bottom-[24px] left-[24px] z-10 max-[809px]:left-1/2 max-[809px]:-translate-x-1/2 max-[809px]:w-full max-[809px]:flex max-[809px]:justify-center">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block text-white font-neue text-[12px] min-[810px]:text-[14px] leading-snug hover:opacity-80 transition-opacity"
      >
        <MotionText
          text={label}
          mode="word"
          duration={2}
          baseDelay={0.1}
          as="span"
        />
      </a>
    </div>
  );
}
