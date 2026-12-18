"use client";

import Image from "next/image";
import { ProjectItem } from "@/lib/projects";
import { MotionText } from "./MotionText";

interface ProjectDetailViewProps {
  project: ProjectItem;
}

export function ProjectDetailView({ project }: ProjectDetailViewProps) {
  return (
    <main className="relative min-h-screen w-full bg-white text-black overflow-hidden">
      <div className="relative w-full flex flex-col items-center justify-center gap-[6px] pt-[80px] pb-[156px] px-[16px] min-[810px]:px-[24px] min-[1280px]:px-0">
        {/* Subtle Glass Texture Backdrop */}
        <Image
          src="/images/EEaOgnDXbNmR25M8LiioLhUsJo.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center pointer-events-none select-none"
        />

        {/* Section 1: Cover Banner + Intro Card */}
        <section className="relative z-10 w-full max-w-[1268px] min-[1280px]:h-screen max-h-[1080px] grid grid-cols-1 min-[1280px]:grid-cols-2 gap-[6px]">
          <div className="relative min-h-[460px] min-[1280px]:min-h-0 rounded-[8px] overflow-hidden flex items-center justify-center">
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              fill
              priority
              sizes="(max-width: 1279px) 100vw, 634px"
              className="object-cover object-center"
            />
            <p className="relative z-10 font-neue text-[14px] text-white text-center drop-shadow-[0_1px_10px_rgba(0,0,0,0.45)]">
              YEAR ❤︎ {project.year}
            </p>
          </div>

          <div className="min-h-[420px] min-[1280px]:min-h-0 rounded-[8px] bg-white backdrop-blur-[8px] flex flex-col items-center justify-center gap-[60px] min-[1280px]:gap-[99px] px-[32px] py-[44px] text-center">
            <p className="font-neue text-[14px] text-black text-center">
              Client ✤ {project.client}
            </p>

            <div className="flex flex-col items-center justify-center gap-[10px]">
              <MotionText
                text={project.title}
                mode="character"
                duration={1.2}
                baseDelay={0.1}
                as="h1"
                className="font-cravelo text-[42px] min-[810px]:text-[52px] text-black uppercase leading-none"
              />
              <p className="font-neue text-[15px] tracking-[0.02em] text-black/44 max-w-[340px] leading-[1.4]">
                {project.description}
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: Wide Showcase */}
        <section className="relative z-10 w-full max-w-[1268px] h-[45vh] min-[810px]:h-[60vh] rounded-[8px] overflow-hidden">
          <Image
            src={project.gallery.heroWide.src}
            alt={project.gallery.heroWide.alt}
            fill
            sizes="(max-width: 1268px) 100vw, 1268px"
            className="object-cover object-center"
          />
        </section>

        {/* Section 3: 2-Column Showcase */}
        <section className="relative z-10 w-full max-w-[1268px] min-[1280px]:h-[60vh] grid grid-cols-1 min-[1280px]:grid-cols-2 gap-[6px]">
          <div className="relative min-h-[340px] min-[1280px]:min-h-0 rounded-[8px] overflow-hidden">
            <Image
              src={project.gallery.pairTopLeft.src}
              alt={project.gallery.pairTopLeft.alt}
              fill
              sizes="(max-width: 1279px) 100vw, 634px"
              className="object-cover object-center"
            />
          </div>
          <div className="relative min-h-[340px] min-[1280px]:min-h-0 rounded-[8px] overflow-hidden">
            <Image
              src={project.gallery.pairTopRight.src}
              alt={project.gallery.pairTopRight.alt}
              fill
              sizes="(max-width: 1279px) 100vw, 634px"
              className="object-cover object-center"
            />
          </div>
        </section>

        {/* Section 4: Mid Wide Showcase */}
        <section className="relative z-10 w-full max-w-[1268px] h-[45vh] min-[810px]:h-[60vh] rounded-[8px] overflow-hidden">
          <Image
            src={project.gallery.midWide.src}
            alt={project.gallery.midWide.alt}
            fill
            sizes="(max-width: 1268px) 100vw, 1268px"
            className="object-cover object-center"
          />
        </section>

        {/* Section 5: Bottom Image + Project Details Card */}
        <section className="relative z-10 w-full max-w-[1268px] min-[1280px]:h-[60vh] grid grid-cols-1 min-[1280px]:grid-cols-2 gap-[6px]">
          <div className="relative min-h-[340px] min-[1280px]:min-h-0 rounded-[8px] overflow-hidden">
            <Image
              src={project.gallery.bottomLeft.src}
              alt={project.gallery.bottomLeft.alt}
              fill
              sizes="(max-width: 1279px) 100vw, 634px"
              className="object-cover object-center"
            />
          </div>
          <div className="min-h-[340px] min-[1280px]:min-h-0 rounded-[8px] bg-white backdrop-blur-[8px] flex flex-col items-center justify-center gap-[60px] min-[1280px]:gap-[99px] px-[32px] py-[44px] text-center">
            <p className="font-neue text-[16px] text-black max-w-[318px] leading-[1.45]">
              {project.details}
            </p>
            <p className="font-neue text-[14px] text-black text-center">
              {project.client} ✤ {project.year}
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
