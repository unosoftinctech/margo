"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CLOSE_ICON_SVG, MENU_ICON_SVG } from "@/lib/svgs";

const NAV_ITEMS = [
  { label: "HOME", href: "/" },
  { label: "WORK", href: "/work" },
  { label: "ABOUT", href: "/about" },
  { label: "CONTACT", href: "/contact" },
];

const SPRING = {
  type: "spring" as const,
  stiffness: 500,
  damping: 60,
  mass: 1,
};

export function NavBar() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const mobileOpen = openPath === pathname;

  return (
    <>
      {/* Desktop Nav Bar (>= 810px) */}
      <nav
        aria-label="Primary navigation"
        className="hidden min-[810px]:flex fixed bottom-[24px] left-1/2 -translate-x-1/2 z-50 w-[697px] h-[58px] rounded-[8px] backdrop-blur-[54px] bg-transparent items-center justify-center overflow-hidden"
      >
        <div className="flex items-center justify-center gap-[10px] h-[52px] px-[6px]">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className="group relative w-[164px] h-[50px] rounded-[8px] border border-white/14 overflow-hidden flex items-center justify-center transition-colors duration-300 hover:bg-white hover:border-white"
              >
                <span
                  className={`font-neue text-[12px] uppercase tracking-normal transition-colors duration-300 ${
                    isActive
                      ? "text-white group-hover:text-black"
                      : "text-white group-hover:text-black"
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Phone Nav Bar (< 810px) */}
      <nav
        aria-label="Mobile navigation"
        className="flex min-[810px]:hidden fixed bottom-[24px] left-1/2 -translate-x-1/2 z-50 w-[calc(100vw-32px)] max-w-[358px]"
      >
        <motion.div
          layout
          transition={SPRING}
          className={`w-full rounded-[8px] overflow-hidden ${
            mobileOpen
              ? "bg-black/9 backdrop-blur-[24px] p-[8px]"
              : "bg-transparent backdrop-blur-[54px] px-[8px] py-[4px]"
          }`}
        >
          <AnimatePresence mode="wait" initial={false}>
            {!mobileOpen ? (
              <motion.div
                key="closed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="flex items-center justify-center gap-[8px] h-[52px] w-full"
              >
                <Link
                  href="/"
                  className="flex-1 h-[50px] rounded-[8px] border border-white/14 flex items-center justify-center overflow-hidden"
                >
                  <span className="font-cravelo text-[28px] uppercase text-white leading-none">
                    margot
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => setOpenPath(pathname)}
                  aria-label="Open menu"
                  aria-expanded={false}
                  className="flex-1 h-[50px] rounded-[8px] bg-white border border-white flex items-center justify-center cursor-pointer"
                >
                  <span
                    className="w-[24px] h-[24px] inline-flex items-center justify-center"
                    dangerouslySetInnerHTML={{ __html: MENU_ICON_SVG }}
                  />
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="open"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={SPRING}
                className="flex flex-col items-center justify-center gap-[10px] w-full"
              >
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenPath(null)}
                    className="w-full h-[50px] rounded-[8px] bg-white text-black flex items-center justify-center font-neue text-[12px] uppercase transition-colors hover:bg-neutral-200"
                  >
                    {item.label}
                  </Link>
                ))}
                <button
                  type="button"
                  onClick={() => setOpenPath(null)}
                  aria-label="Close menu"
                  aria-expanded={true}
                  className="w-full h-[50px] rounded-[8px] bg-white border border-white flex items-center justify-center cursor-pointer"
                >
                  <span
                    className="w-[24px] h-[24px] inline-flex items-center justify-center"
                    dangerouslySetInnerHTML={{ __html: CLOSE_ICON_SVG }}
                  />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </nav>
    </>
  );
}
