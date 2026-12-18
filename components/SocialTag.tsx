"use client";

import { motion } from "motion/react";

interface SocialTagProps {
  label: string;
  href: string;
  delay?: number;
}

export function SocialTag({ label, href, delay = 0 }: SocialTagProps) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 150 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{
        backgroundColor: "rgba(255, 255, 255, 0.14)",
        backdropFilter: "blur(12px)",
      }}
      transition={{
        type: "spring",
        stiffness: 113,
        damping: 30,
        mass: 2,
        delay,
      }}
      className="inline-flex items-center justify-center px-[16px] py-[8px] rounded-[32px] border border-white text-white font-neue text-[14px] leading-none whitespace-nowrap cursor-pointer transition-[backdrop-filter] duration-300"
    >
      {label}
    </motion.a>
  );
}
