"use client";

import { motion } from "motion/react";

interface MotionTextProps {
  text: string;
  mode?: "character" | "word";
  duration?: number;
  baseDelay?: number;
  stagger?: number;
  className?: string;
  as?: "h1" | "h2" | "p" | "span";
}

export function MotionText({
  text,
  mode = "word",
  duration = mode === "character" ? 1.2 : 2.0,
  baseDelay = 0.1,
  stagger = mode === "character" ? 0.035 : 0.045,
  className = "",
  as = "p",
}: MotionTextProps) {
  const Tag = motion[as];

  if (mode === "character") {
    const words = text.split(" ");
    let charIndex = 0;

    return (
      <Tag className={className}>
        {words.map((word, wIdx) => (
          <span key={`w-${wIdx}`} className="inline-block whitespace-nowrap">
            {Array.from(word).map((char, cIdx) => {
              const idx = charIndex++;
              return (
                <motion.span
                  key={`c-${wIdx}-${cIdx}`}
                  className="inline-block"
                  initial={{ opacity: 0, y: 10, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{
                    type: "spring",
                    duration,
                    bounce: 0,
                    delay: baseDelay + idx * stagger,
                  }}
                >
                  {char}
                </motion.span>
              );
            })}
            {wIdx < words.length - 1 ? "\u00A0" : ""}
          </span>
        ))}
      </Tag>
    );
  }

  const tokens = text.split(/(\s+)/);
  let wordCounter = 0;

  return (
    <Tag className={className}>
      {tokens.map((token, idx) => {
        if (/^\s+$/.test(token)) {
          return <span key={`sp-${idx}`}>{" "}</span>;
        }
        const curIdx = wordCounter++;
        return (
          <motion.span
            key={`wd-${idx}`}
            className="inline-block"
            initial={{ opacity: 0, y: 10, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              type: "spring",
              duration,
              bounce: 0,
              delay: baseDelay + curIdx * stagger,
            }}
          >
            {token}
          </motion.span>
        );
      })}
    </Tag>
  );
}
