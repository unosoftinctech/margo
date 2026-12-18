"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { MotionText } from "./MotionText";
import { CreditBadge } from "./CreditBadge";
import { TOOL_LOGOS_BOTTOM, TOOL_LOGOS_TOP } from "@/lib/svgs";

const WEATHER_CODE_MAP: Record<number, { line1: string; line2: string }> = {
  0: { line1: "Mostly", line2: "Clear sky" },
  1: { line1: "Mostly", line2: "Mainly clear" },
  2: { line1: "Mostly", line2: "Partly cloudy" },
  3: { line1: "Mostly", line2: "Overcast" },
  45: { line1: "Mostly", line2: "Smoky haze" },
  48: { line1: "Mostly", line2: "Smoky haze" },
  51: { line1: "Light", line2: "Drizzle" },
  61: { line1: "Light", line2: "Rain" },
  71: { line1: "Light", line2: "Snow" },
  80: { line1: "Rain", line2: "Showers" },
  95: { line1: "Thunder", line2: "Storm" },
};

export function AboutView() {
  const [yearsCount, setYearsCount] = useState(0);
  const [weather, setWeather] = useState({
    temp: "-2",
    line1: "Mostly",
    line2: "Smoky haze",
  });

  // Experience counter 0 -> 5 looping gently like Framer Counter ($control__end: 5, $control__speed: 150, $control__loop: true)
  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current = current >= 5 ? 0 : current + 1;
      setYearsCount(current);
    }, 850);
    return () => clearInterval(interval);
  }, []);

  // Optional live NYC weather enhancement with graceful fallback
  useEffect(() => {
    let cancelled = false;
    fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=40.7128&longitude=-74.0060&current=temperature_2m,weather_code&temperature_unit=celsius"
    )
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (cancelled || !data?.current) return;
        const t = Math.round(data.current.temperature_2m);
        const code = data.current.weather_code as number;
        const desc = WEATHER_CODE_MAP[code] || {
          line1: "Mostly",
          line2: "Clear",
        };
        setWeather({ temp: String(t), ...desc });
      })
      .catch(() => {
        // Keep fallback
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className="relative min-h-screen w-full overflow-hidden">
      <header className="relative min-h-screen w-full flex flex-col items-center justify-center px-[16px] min-[810px]:px-[44px] min-[1280px]:px-[44px] pt-[16px] min-[810px]:pt-[44px] min-[1280px]:pt-[80px] pb-[156px] overflow-hidden">
        {/* Background */}
        <Image
          src="/images/EEaOgnDXbNmR25M8LiioLhUsJo.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center pointer-events-none select-none"
        />

        {/* Bento Grid */}
        <div className="relative z-10 w-full max-w-[1268px] min-[1280px]:h-[calc(100vh-236px)] min-[1280px]:max-h-[900px] min-[1280px]:min-h-[600px] grid grid-cols-1 min-[1280px]:grid-cols-4 gap-[6px]">
          {/* Col 1: Experience + Services */}
          <div className="flex flex-col gap-[6px] min-[1280px]:h-full">
            {/* Experience Card */}
            <div className="flex-1 min-h-[280px] min-[1280px]:min-h-0 rounded-[8px] border border-white/57 backdrop-blur-[8px] bg-gradient-to-b from-transparent to-white/43 p-[16px] flex flex-col justify-between items-center overflow-hidden">
              <p className="font-neue text-[14px] text-white text-center">
                ✤ Experience ✦
              </p>
              <div className="w-[162px] h-[162px] rounded-[30px] bg-gradient-to-b from-transparent to-white/27 flex items-center justify-center overflow-hidden">
                <span className="font-neue font-light text-[115px] leading-none text-white tabular-nums select-none">
                  {yearsCount}
                </span>
              </div>
              <p className="font-neue text-[14px] text-white text-center">
                ✧ ✧ ✧
              </p>
            </div>

            {/* Services Card */}
            <div className="relative flex-1 min-h-[320px] min-[1280px]:min-h-0 rounded-[8px] border border-white/57 backdrop-blur-[8px] p-[16px] flex flex-col justify-between items-center overflow-hidden">
              <Image
                src="/images/DiOickccrMLZB76F5aGM3pXo74I.png"
                alt=""
                fill
                sizes="(max-width: 1279px) 100vw, 315px"
                className="object-cover object-center -z-10"
              />
              <p className="font-neue text-[14px] text-white text-center">
                ✤ Services ✦
              </p>
              <div className="flex flex-col items-center justify-center gap-[10px]">
                <div className="flex items-center justify-center gap-[10px]">
                  <span className="px-[14px] py-[14px] rounded-[24px] border border-white font-neue text-[14px] leading-none text-white whitespace-nowrap">
                    WEB ✤ DESIGN
                  </span>
                  <span className="px-[14px] py-[14px] rounded-[24px] border border-white font-neue text-[14px] leading-none text-white whitespace-nowrap">
                    ART ❊
                  </span>
                </div>
                <div className="flex items-center justify-center gap-[10px]">
                  <span className="px-[14px] py-[14px] rounded-[24px] border border-white font-neue text-[14px] leading-none text-white whitespace-nowrap">
                    DIGITAL ✪
                  </span>
                  <span className="px-[14px] py-[14px] rounded-[24px] border border-white font-neue text-[14px] leading-none text-white whitespace-nowrap">
                    FRAMER ✦ DESIGN
                  </span>
                </div>
              </div>
              <p className="font-neue text-[14px] text-white text-center">
                ✧ ✧ ✧
              </p>
            </div>
          </div>

          {/* Col 2: Margot Quinn Portrait Feature */}
          <div className="relative min-h-[460px] min-[1280px]:h-full rounded-[8px] overflow-hidden py-[24px] px-[20px] flex flex-col justify-between items-center">
            <Image
              src="/images/x4iaytwYLu0SFEMa6vkHMao05fA.png"
              alt="Margot Quinn editorial"
              fill
              priority
              sizes="(max-width: 1279px) 100vw, 315px"
              className="object-cover object-center -z-10"
            />
            <p className="font-neue text-[14px] text-white text-center">
              Based in ❤︎ New York City
            </p>

            <div className="flex flex-col items-center justify-center gap-[10px]">
              <MotionText
                text="margot ✻"
                mode="character"
                duration={1.2}
                baseDelay={0.1}
                className="font-cravelo text-[52px] text-white uppercase leading-none"
              />
              <div className="flex flex-col items-end">
                <MotionText
                  text="quinn"
                  mode="character"
                  duration={1.2}
                  baseDelay={0.15}
                  className="font-cravelo text-[52px] text-white uppercase leading-none"
                />
                <span className="font-neue text-[14px] text-white leading-snug">
                  Creative Director
                </span>
              </div>
            </div>

            <p className="font-neue text-[15px] text-white text-left max-w-[222px] leading-[1.35]">
              A New York-based ✦ digital designer ✢ art director with a passion
              for captivating ✪ visual experiences.
            </p>
          </div>

          {/* Col 3: Stacks & Tools + Current Weather */}
          <div className="flex flex-col gap-[6px] min-[1280px]:h-full">
            {/* Tools Ticker Card */}
            <div className="relative flex-1 min-h-[320px] min-[1280px]:min-h-0 rounded-[8px] overflow-hidden flex flex-col justify-center items-center gap-[10px]">
              <Image
                src="/images/BST9oz3M3lAs0mvZBpXLaY5tNI.jpg"
                alt=""
                fill
                sizes="(max-width: 1279px) 100vw, 315px"
                className="object-cover object-center -z-10"
              />
              <p className="font-neue text-[14px] text-white text-center">
                Stacks ❤︎ Tools
              </p>
              <div className="w-full flex flex-col gap-[10px] overflow-hidden">
                {/* Top Ticker (Right) */}
                <div className="w-full h-[80px] overflow-hidden ticker-mask flex items-center">
                  <div className="flex gap-[16px] animate-marquee-right w-max px-[8px]">
                    {[...TOOL_LOGOS_TOP, ...TOOL_LOGOS_TOP, ...TOOL_LOGOS_TOP, ...TOOL_LOGOS_TOP].map(
                      (logo, idx) => (
                        <div
                          key={`top-${logo.name}-${idx}`}
                          title={logo.name}
                          className="w-[100px] h-[68px] rounded-[8px] bg-white/14 border border-white/44 flex items-center justify-center shrink-0"
                        >
                          <span
                            className="inline-flex items-center justify-center"
                            dangerouslySetInnerHTML={{ __html: logo.svg }}
                          />
                        </div>
                      )
                    )}
                  </div>
                </div>

                {/* Bottom Ticker (Left) */}
                <div className="w-full h-[80px] overflow-hidden ticker-mask flex items-center">
                  <div className="flex gap-[16px] animate-marquee-left w-max px-[8px]">
                    {[...TOOL_LOGOS_BOTTOM, ...TOOL_LOGOS_BOTTOM, ...TOOL_LOGOS_BOTTOM, ...TOOL_LOGOS_BOTTOM].map(
                      (logo, idx) => (
                        <div
                          key={`bot-${logo.name}-${idx}`}
                          title={logo.name}
                          className="w-[100px] h-[68px] rounded-[8px] bg-white/14 border border-white/44 flex items-center justify-center shrink-0"
                        >
                          <span
                            className="inline-flex items-center justify-center"
                            dangerouslySetInnerHTML={{ __html: logo.svg }}
                          />
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Weather Report Card */}
            <div className="flex-1 min-h-[280px] min-[1280px]:min-h-0 rounded-[8px] border border-white/57 backdrop-blur-[8px] bg-gradient-to-b from-black/66 to-white/43 p-[16px] flex flex-col justify-between items-center overflow-hidden">
              <p className="font-neue text-[14px] text-white text-center">
                ✤ Current Weather ✦
              </p>
              <div className="w-[162px] h-[162px] rounded-[30px] bg-gradient-to-b from-transparent to-white/27 flex flex-col items-center justify-center gap-[10px] overflow-hidden">
                <div className="flex items-start justify-center">
                  <MotionText
                    text={weather.temp}
                    mode="character"
                    duration={1.2}
                    baseDelay={0.1}
                    className="font-neue text-[58px] leading-none text-white"
                  />
                  <span className="font-neue text-[14px] text-white leading-none ml-[2px]">
                    ○
                  </span>
                </div>
                <div className="flex flex-col items-center justify-center gap-[4px]">
                  <span className="font-neue text-[14px] text-white leading-none">
                    {weather.line1}
                  </span>
                  <span className="font-neue text-[14px] text-white leading-none text-center">
                    {weather.line2}
                  </span>
                </div>
              </div>
              <p className="font-neue text-[14px] text-white text-center">
                ✧ NYC ✧
              </p>
            </div>
          </div>

          {/* Col 4: Work Experience */}
          <div className="relative min-h-[540px] min-[1280px]:min-h-0 min-[1280px]:h-full rounded-[8px] overflow-hidden px-[16px] pb-[16px] flex flex-col justify-end items-center">
            <Image
              src="/images/lMwr2LV9A9DWfuFOPRLEvyqdPs.png"
              alt="Margot Quinn monochrome portrait"
              fill
              sizes="(max-width: 1279px) 100vw, 315px"
              className="object-cover object-center -z-10"
            />
            <div className="w-full max-w-[343px] flex flex-col items-center gap-[24px]">
              <p className="font-neue text-[14px] text-white text-center">
                ✤ Work Experience ✦
              </p>
              <div className="w-full flex flex-col gap-[4px] opacity-75">
                <div className="w-full h-[1px] bg-white/80" />
                <div className="w-full px-[12px] py-[8px] flex items-center justify-between text-[12px] font-neue text-white">
                  <span>Now-2024</span>
                  <span>Creative Director</span>
                  <span>Dribbble LLC</span>
                </div>
                <div className="w-full h-[1px] bg-white/80" />
                <div className="w-full px-[12px] py-[8px] flex items-center justify-between text-[12px] font-neue text-white">
                  <span>2024-2022</span>
                  <span>Art Director</span>
                  <span>Pentagram</span>
                </div>
                <div className="w-full h-[1px] bg-white/80" />
                <div className="w-full px-[12px] py-[8px] flex items-center justify-between text-[12px] font-neue text-white">
                  <span>2022-2020</span>
                  <span>Designer</span>
                  <span>Spotify</span>
                </div>
                <div className="w-full h-[1px] bg-white/80" />
              </div>
            </div>
          </div>
        </div>

        <CreditBadge variant="default" />
      </header>
    </main>
  );
}
