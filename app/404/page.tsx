import type { Metadata } from "next";
import { NotFoundView } from "@/components/NotFoundView";

export const metadata: Metadata = {
  title: "404 - Margot - Minimal Portfolio Template",
};

export default function FourOhFourPage() {
  return <NotFoundView />;
}
