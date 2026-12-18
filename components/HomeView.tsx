"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { MotionText } from "./MotionText";
import { SocialTag } from "./SocialTag";
import { CreditBadge } from "./CreditBadge";

export function HomeView() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden">
      <header className="relative min-h-screen w-full flex flex-col items-center justify-center px-[16px] min-[810px]:px-[44px] min-[1280px]:px-[160px] pt-[16px] min-[810px]:pt-[44px] min-[1280px]:pt-[80px] pb-[124px] min-[810px]:pb-[156px] overflow-hidden">
        {/* Background Glass Texture Image */}
        <Image
          src="/images/RJGpkgpTtSZw6m4HZgjoGDiAH98.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center pointer-events-none select-none"
        />

        {/* Desktop & Tablet Glass Introduction Card */}
        <div className="relative z-10 w-full max-w-[1440px] min-[810px]:h-[calc(100vh-200px)] min-[1280px]:h-[calc(100vh-236px)] min-[810px]:max-h-[800px] min-[810px]:min-h-[580px] rounded-[8px] border border-white/29 bg-white/5 backdrop-blur-[16px] overflow-hidden flex flex-col justify-between items-center pt-[24px] min-[810px]:pt-[44px] pb-[0px] min-[810px]:pb-[64px] px-[14px] min-[810px]:max-[1279px]:px-[44px]">
          {/* PORTFOLIO Headline */}
          <div className="w-full relative z-0">
            <MotionText
              text="PORTFOLIO"
              mode="character"
              duration={1.2}
              baseDelay={0.1}
              stagger={0.03}
              as="h1"
              className="font-cravelo text-white text-center leading-[0.9] tracking-[-0.01em] select-none text-[clamp(56px,15.2vw,224px)] min-[810px]:max-[1279px]:text-[132px] min-[1280px]:text-[min(224px,15.2vw)]"
            />
          </div>

          {/* Center Portrait Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              type: "spring",
              duration: 2.1,
              bounce: 0.2,
              delay: 0,
            }}
            className="relative min-[810px]:absolute min-[810px]:bottom-0 min-[810px]:left-1/2 min-[810px]:-translate-x-1/2 z-[1] w-[min(100%,340px)] min-[810px]:w-[min(677px,62%)] aspect-[677/560.5] pointer-events-none select-none -mt-[22px] min-[810px]:mt-0"
          >
            <Image
              src="/images/nvzRiJxuaabq6G6x23s2hRxAyfc.png"
              alt="Margot Quinn portrait"
              fill
              priority
              sizes="(max-width: 809px) 340px, 677px"
              className="object-contain object-bottom"
            />
          </motion.div>

          {/* Desktop Bottom About Stack (>= 810px) */}
          <div className="hidden min-[810px]:flex w-full items-end justify-between relative z-[9] px-[16px] min-[1280px]:px-[64px]">
            <div className="flex flex-col items-start gap-[24px]">
              <MotionText
                text="A ✦ digital designer ✢ art director with a passion for captivating ✪ visual experiences."
                mode="word"
                duration={2}
                baseDelay={0.1}
                className="font-neue text-white text-[22px] min-[1280px]:text-[28px] leading-[1.25] max-w-[360px] min-[1280px]:max-w-[420px]"
              />
              <div className="flex items-center gap-[10px]">
                <SocialTag
                  label="Instagram"
                  href="https://www.instagram.com/"
                  delay={0}
                />
                <SocialTag
                  label="Twitter"
                  href="https://x.com"
                  delay={0.6}
                />
              </div>
              <MotionText
                text="Based in ✧  ✢  ✫ New York"
                mode="word"
                duration={2}
                baseDelay={0.1}
                className="font-neue text-white text-[14px] leading-snug"
              />
            </div>

            <div className="flex flex-col items-start text-left w-[260px] min-[1280px]:w-[311px]">
              <MotionText
                text="MARGOT ✻ QUINN"
                mode="word"
                duration={1.2}
                baseDelay={0.1}
                className="font-cravelo text-white text-[36px] min-[1280px]:text-[48px] leading-[1.05] uppercase"
              />
              <MotionText
                text="Creative Director"
                mode="word"
                duration={1.2}
                baseDelay={0.2}
                className="font-neue text-white text-[16px] min-[1280px]:text-[18px] leading-snug"
              />
            </div>
          </div>
        </div>

        {/* Mobile Secondary Glass About Card (< 810px) */}
        <div className="flex min-[810px]:hidden relative z-10 w-full mt-[8px] rounded-[8px] border border-white/29 bg-white/5 backdrop-blur-[16px] overflow-hidden flex-col items-center text-center pt-[32px] pb-[40px] px-[24px] gap-[24px]">
          <MotionText
            text="A ✦ digital designer ✢ art director with a passion for captivating ✪ visual experiences."
            mode="word"
            duration={2}
            baseDelay={0.1}
            className="font-neue text-white text-[20px] leading-[1.3] max-w-[320px]"
          />
          <div className="flex items-center justify-center gap-[10px]">
            <SocialTag
              label="Instagram"
              href="https://www.instagram.com/"
              delay={0}
            />
            <SocialTag label="Twitter" href="https://x.com" delay={0.6} />
          </div>
          <MotionText
            text="Based in ✧  ✢  ✫ New York"
            mode="word"
            duration={2}
            baseDelay={0.1}
            className="font-neue text-white text-[14px] leading-snug"
          />
          <div className="flex flex-col items-center">
            <MotionText
              text="MARGOT ✻ QUINN"
              mode="word"
              duration={1.2}
              baseDelay={0.1}
              className="font-cravelo text-white text-[36px] leading-[1.05] uppercase"
            />
            <MotionText
              text="Creative Director"
              mode="word"
              duration={1.2}
              baseDelay={0.2}
              className="font-neue text-white text-[14px] leading-snug"
            />
          </div>
        </div>

        <CreditBadge variant="home" />
      </header>
    </main>
  );
}
