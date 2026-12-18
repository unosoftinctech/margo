import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { NavBar } from "@/components/NavBar";

const cravelo = localFont({
  src: "../public/fonts/CraveloDEMO-Regular.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-cravelo",
  display: "swap",
});

const neueMontreal = localFont({
  src: [
    {
      path: "../public/fonts/NeueMontreal-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/NeueMontreal-Light.woff2",
      weight: "300",
      style: "normal",
    },
  ],
  variable: "--font-neue-montreal",
  display: "swap",
});

const inter = localFont({
  src: [
    { path: "../public/fonts/Inter-400.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/Inter-500.woff2", weight: "500", style: "normal" },
    { path: "../public/fonts/Inter-600.woff2", weight: "600", style: "normal" },
    { path: "../public/fonts/Inter-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});

const baseUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: "Margot - Minimal Portfolio Template",
  description:
    "Minimalistic Portfolio – Crafted in Framer with a Black & Sleek Glassmorphism Design, a sleek black theme with stunning glassmorphism effects for a sophisticated, cutting-edge visual appeal. Design and developed by Future Things.",
  icons: {
    icon: [
      {
        url: "/images/dggCM4Qpk7UeBMsEulLUcJons6M.svg",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/images/EXC9Xee3HnQiR8S70GzRZBClGB0.svg",
        media: "(prefers-color-scheme: dark)",
      },
    ],
  },
  openGraph: {
    title: "Margot - Minimal Portfolio Template",
    description:
      "Minimalistic Portfolio – Crafted in Framer with a Black & Sleek Glassmorphism Design, a sleek black theme with stunning glassmorphism effects for a sophisticated, cutting-edge visual appeal. Design and developed by Future Things.",
    images: [{ url: "/images/f2NFYW9QOdLpGXfA6Ba6UhpNYDw.png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Margot - Minimal Portfolio Template",
    description:
      "Minimalistic Portfolio – Crafted in Framer with a Black & Sleek Glassmorphism Design, a sleek black theme with stunning glassmorphism effects for a sophisticated, cutting-edge visual appeal. Design and developed by Future Things.",
    images: ["/images/f2NFYW9QOdLpGXfA6Ba6UhpNYDw.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cravelo.variable} ${neueMontreal.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#050505] text-white selection:bg-white selection:text-black">
        {children}
        <NavBar />
      </body>
    </html>
  );
}
