"use client";

import Image from "next/image";
import { useState, FormEvent } from "react";
import { MotionText } from "./MotionText";
import { SocialTag } from "./SocialTag";
import { CreditBadge } from "./CreditBadge";

type SubmitState = "idle" | "loading" | "success" | "error";

export function ContactView() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<SubmitState>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <main className="relative min-h-screen w-full overflow-hidden">
      <header className="relative min-h-screen w-full flex flex-col items-center justify-center px-[16px] min-[810px]:px-[44px] min-[1280px]:px-[44px] pt-[16px] min-[810px]:pt-[44px] min-[1280px]:pt-[80px] pb-[156px] overflow-hidden">
        <Image
          src="/images/yVaP7Gvi5kiXe2nrqUCEJVpdr7A.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center pointer-events-none select-none"
        />

        <div className="relative z-10 w-full max-w-[1200px] min-[810px]:h-[calc(100vh-200px)] min-[1280px]:h-[calc(100vh-236px)] min-[810px]:max-h-[900px] min-[810px]:min-h-[560px] rounded-[8px] border border-white/32 backdrop-blur-[8px] p-[24px] max-[809px]:pt-[44px] flex flex-col min-[810px]:flex-row items-center gap-[24px] min-[1280px]:gap-[4px] overflow-hidden">
          {/* Left Form Column */}
          <div className="w-full min-[810px]:flex-1 flex flex-col items-center justify-center gap-[38px] min-[810px]:gap-[17px]">
            <div className="w-full flex flex-col items-center gap-[10px]">
              <MotionText
                text="SAY HELLO"
                mode="character"
                duration={1.2}
                baseDelay={0.1}
                as="h1"
                className="font-cravelo text-[48px] min-[810px]:text-[76px] text-white text-center leading-none"
              />
              <div className="flex flex-col min-[810px]:flex-row items-center justify-center gap-[8px] min-[810px]:gap-[12px] font-neue text-[14px] min-[810px]:text-[16px] text-white">
                <a
                  href="mailto:hello@margot-quinn.com"
                  className="hover:opacity-80 transition-opacity"
                >
                  hello@margot-quinn.com
                </a>
                <span>✦</span>
                <a
                  href="tel:+1988636474"
                  className="hover:opacity-80 transition-opacity"
                >
                  +212 455 563
                </a>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="w-full min-[810px]:w-[76%] flex flex-col gap-[20px] min-[810px]:gap-[12px]"
            >
              <label className="flex flex-col gap-[10px] w-full">
                <span className="font-[family-name:var(--font-inter)] text-[15px] min-[810px]:text-[12px] font-medium text-white">
                  Enter Name
                </span>
                <input
                  type="text"
                  name="Name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  placeholder="Margot Quinn"
                  required
                  className="w-full h-[40px] px-[12px] rounded-[4px] bg-[#bbbbbb]/12 border border-[#888888]/10 text-[16px] min-[810px]:text-[14px] text-white placeholder:text-white/45 outline-none focus:border-white/40 transition-colors"
                />
              </label>

              <label className="flex flex-col gap-[10px] w-full">
                <span className="font-[family-name:var(--font-inter)] text-[15px] min-[810px]:text-[12px] font-medium text-white">
                  Enter mail ID
                </span>
                <input
                  type="email"
                  name="Email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  placeholder="margot@framer.com"
                  required
                  className="w-full h-[40px] px-[12px] rounded-[4px] bg-[#bbbbbb]/12 border border-[#888888]/10 text-[16px] min-[810px]:text-[14px] text-white placeholder:text-white/45 outline-none focus:border-white/40 transition-colors"
                />
              </label>

              <label className="flex flex-col gap-[10px] w-full">
                <span className="font-[family-name:var(--font-inter)] text-[15px] min-[810px]:text-[12px] font-medium text-white">
                  Message
                </span>
                <textarea
                  name="Message"
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  placeholder="Hello..."
                  required
                  rows={4}
                  className="w-full min-h-[100px] p-[12px] rounded-[4px] bg-[#bbbbbb]/12 border border-[#888888]/10 text-[16px] min-[810px]:text-[14px] text-white placeholder:text-white/45 outline-none focus:border-white/40 transition-colors resize-y"
                />
              </label>

              <button
                type="submit"
                disabled={status === "loading"}
                className={`w-full h-[40px] rounded-[4px] flex items-center justify-center transition-all duration-200 cursor-pointer ${
                  status === "error"
                    ? "bg-[#ff2244]/15 text-[#ff2244]"
                    : status === "loading"
                      ? "bg-[#d9d9d9] text-black"
                      : "bg-white hover:bg-white/85 text-black"
                }`}
              >
                {status === "loading" ? (
                  <span
                    aria-label="Submitting"
                    className="w-[20px] h-[20px] rounded-full border-2 border-black/20 border-t-black animate-spin"
                  />
                ) : status === "success" ? (
                  <span className="font-[family-name:var(--font-inter)] text-[14px] font-semibold">
                    Thank you
                  </span>
                ) : status === "error" ? (
                  <span className="font-[family-name:var(--font-inter)] text-[14px] font-semibold">
                    Something went wrong
                  </span>
                ) : (
                  <span className="font-neue text-[14px] uppercase">
                    Submit
                  </span>
                )}
              </button>
            </form>
          </div>

          {/* Right Portrait Image Column */}
          <div className="relative w-full min-[810px]:w-1/2 h-[387px] min-[810px]:h-full rounded-[4px] overflow-hidden flex flex-col justify-end items-end p-[24px]">
            <Image
              src="/images/gmgt3uFPgUR0HMEPtrbEqnh8WuA.png"
              alt="Margot Quinn Studio"
              fill
              priority
              sizes="(max-width: 809px) 100vw, 50vw"
              className="object-cover object-center -z-10"
            />
            <div className="relative z-10 flex items-center justify-center gap-[10px]">
              <SocialTag
                label="Instagram"
                href="https://www.instagram.com/"
                delay={0}
              />
              <SocialTag label="Twitter" href="https://x.com" delay={0.6} />
            </div>
          </div>
        </div>

        <CreditBadge variant="default" />
      </header>
    </main>
  );
}
