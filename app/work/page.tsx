import type { Metadata } from "next";
import { WorkShowcase } from "@/components/WorkShowcase";

export const metadata: Metadata = {
  title: "Work - Margot - Minimal Portfolio Template",
};

export default function WorkPage() {
  return <WorkShowcase />;
}
