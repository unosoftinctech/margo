"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { PROJECTS } from "@/lib/projects";
import { MotionText } from "./MotionText";
import { CreditBadge } from "./CreditBadge";

const CARD_SPRING = {
  type: "spring" as const,
  stiffness: 500,
  damping: 60,
  mass: 1,
};

export function WorkShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(
      PROJECTS.length - 1,
      Math.max(0, Math.floor(latest * PROJECTS.length))
    );
    if (idx !== activeIndex) {
      setActiveIndex(idx);
    }
  });

  const scrollToProject = (index: number) => {
    const el = containerRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(PROJECTS.length - 1, index));
    const maxScroll = el.offsetHeight - window.innerHeight;
    const targetY =
      el.offsetTop + ((clamped + 0.5) / PROJECTS.length) * maxScroll;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        scrollToProject(activeIndex + 1);
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        scrollToProject(activeIndex - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex]);

  const activeProject = PROJECTS[activeIndex];

  return (
    <main className="relative w-full bg-[#050505]">
      <div
        ref={containerRef}
        className="relative w-full"
        style={{ height: "calc(100vh + 1400px)" }}
      >
        {/* Sticky 100vh 3D Showcase */}
        <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
          {/* Dynamic Background Color */}
          <motion.div
            className="absolute inset-0 z-0"
            animate={{
              backgroundColor: activeProject.workShowcase.isImageBg
                ? "#050505"
                : activeProject.workShowcase.background,
            }}
            transition={CARD_SPRING}
          />

          {/* Figure-AI Background Image Layer */}
          <motion.div
            className="absolute inset-0 z-0 pointer-events-none"
            animate={{ opacity: activeIndex === 0 ? 1 : 0 }}
            transition={CARD_SPRING}
          >
            <Image
              src="/images/DiOickccrMLZB76F5aGM3pXo74I.png"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>

          {/* 3D Perspective Card Stack */}
          <div
            className="relative z-[2] w-full h-full flex items-center justify-center overflow-visible"
            style={{
              perspective: "500px",
              transformStyle: "preserve-3d",
            }}
          >
            {PROJECTS.map((project, i) => {
              const offset = i - activeIndex;
              const isActive = offset === 0;

              let innerRotateX = 0;
              let innerTranslateZ = 1;
              if (offset > 0) {
                innerRotateX = -90;
                innerTranslateZ = -(200 + offset * 50);
              } else if (offset < 0) {
                innerRotateX = 90;
                innerTranslateZ = 200 + -offset * 50;
              }

              return (
                <div
                  key={project.id}
                  className="absolute w-[200px] h-[280px] overflow-visible"
                  style={{
                    top: "calc(50% - 140px)",
                    left: "calc(50% - 100px)",
                    transform: "rotateX(90deg)",
                    transformStyle: "preserve-3d",
                    zIndex: isActive ? 20 : 10 - Math.abs(offset),
                  }}
                >
                  <motion.div
                    className="absolute inset-0 w-[200px] h-[280px] overflow-visible"
                    style={{ transformStyle: "preserve-3d" }}
                    animate={{
                      rotateX: innerRotateX,
                      z: innerTranslateZ,
                    }}
                    transition={CARD_SPRING}
                  >
                    {isActive ? (
                      <Link
                        href={`/project-details/${project.slug}`}
                        aria-label={`Explore ${project.title}`}
                        className="block w-[200px] h-[280px] overflow-hidden cursor-pointer shadow-2xl"
                        style={{
                          transform: "rotateX(-90deg)",
                        }}
                      >
                        <Image
                          src={project.workShowcase.cardImage}
                          alt={project.cover.alt}
                          width={200}
                          height={280}
                          priority
                          className="w-full h-full object-cover"
                        />
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => scrollToProject(i)}
                        aria-label={`Select ${project.title}`}
                        className="block w-[200px] h-[280px] overflow-hidden cursor-pointer"
                        style={{
                          transform: "rotateX(-90deg)",
                        }}
                      >
                        <Image
                          src={project.workShowcase.cardImage}
                          alt={project.cover.alt}
                          width={200}
                          height={280}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    )}
                  </motion.div>
                </div>
              );
            })}
          </div>

          {/* Active Project Title & CTA */}
          <Link
            href={`/project-details/${activeProject.slug}`}
            className="absolute inset-0 z-[5] flex flex-col items-center justify-center pointer-events-none"
          >
            <div className="pointer-events-auto flex flex-col items-center justify-center text-center cursor-pointer">
              <MotionText
                key={`title-${activeProject.slug}`}
                text={activeProject.workCardTitle}
                mode="character"
                duration={1.2}
                baseDelay={0.05}
                stagger={0.03}
                as="h1"
                className="font-cravelo text-[52px] min-[810px]:text-[74px] text-white uppercase leading-none tracking-normal drop-shadow-[0_2px_16px_rgba(0,0,0,0.45)] px-4"
              />
            </div>
          </Link>

          <Link
            href={`/project-details/${activeProject.slug}`}
            className="absolute bottom-[34%] min-[810px]:bottom-[344px] left-1/2 -translate-x-1/2 z-[6] pointer-events-auto"
          >
            <MotionText
              key={`cta-${activeProject.slug}`}
              text="Click to Explore"
              mode="word"
              duration={2}
              baseDelay={0.1}
              className="font-neue text-[14px] text-white text-center drop-shadow-[0_1px_8px_rgba(0,0,0,0.5)]"
            />
          </Link>

          {/* Subtle right-side scroll progress indicator */}
          <div className="hidden min-[810px]:flex flex-col gap-[8px] fixed right-[24px] top-1/2 -translate-y-1/2 z-20">
            {PROJECTS.map((project, i) => (
              <button
                key={project.id}
                type="button"
                onClick={() => scrollToProject(i)}
                aria-label={`Jump to ${project.title}`}
                className={`w-[6px] rounded-full transition-all duration-300 cursor-pointer ${
                  i === activeIndex
                    ? "h-[24px] bg-white"
                    : "h-[6px] bg-white/35 hover:bg-white/70"
                }`}
              />
            ))}
          </div>

          <CreditBadge variant="default" />
        </div>
      </div>
    </main>
  );
}
