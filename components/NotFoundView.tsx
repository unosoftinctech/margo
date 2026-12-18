"use client";

import Image from "next/image";
import { MotionText } from "./MotionText";
import { CreditBadge } from "./CreditBadge";

export function NotFoundView() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden">
      <header className="relative min-h-screen w-full flex flex-col items-center justify-center px-[16px] min-[810px]:px-[44px] min-[1280px]:px-0 pt-[16px] min-[810px]:pt-[44px] min-[1280px]:pt-[80px] pb-[156px] overflow-hidden">
        <Image
          src="/images/yVaP7Gvi5kiXe2nrqUCEJVpdr7A.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center pointer-events-none select-none"
        />

        <div className="relative z-10 w-full max-w-[1268px] min-[810px]:h-[calc(100vh-200px)] min-[1280px]:h-[calc(100vh-236px)] min-[810px]:max-h-[900px] min-[810px]:min-h-[540px] rounded-[8px] border border-white/32 backdrop-blur-[8px] p-[24px] flex flex-col min-[1280px]:flex-row items-center gap-[16px] min-[1280px]:gap-[4px] overflow-hidden">
          {/* Left 404 Message */}
          <div className="w-full min-[1280px]:flex-1 flex flex-col items-center justify-center gap-[17px] py-[40px] min-[1280px]:py-0">
            <MotionText
              text="404"
              mode="character"
              duration={1.2}
              baseDelay={0.1}
              as="h1"
              className="font-cravelo text-[76px] text-white text-center leading-none"
            />
            <MotionText
              text="Oops…Page not found"
              mode="character"
              duration={1.2}
              baseDelay={0.15}
              as="h2"
              className="font-cravelo text-[28px] min-[810px]:text-[32px] text-white text-center uppercase leading-tight"
            />
          </div>

          {/* Right Editorial Image */}
          <div className="relative w-full min-[1280px]:w-1/2 h-[387px] min-[1280px]:h-full rounded-[4px] overflow-hidden">
            <Image
              src="/images/n5aNP2OaUoTao2Lsz7XX02XJhk.png"
              alt="Page not found visual"
              fill
              priority
              sizes="(max-width: 1279px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
        </div>

        <CreditBadge variant="default" />
      </header>
    </main>
  );
}
