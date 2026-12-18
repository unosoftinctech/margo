import type { Metadata } from "next";
import { ContactView } from "@/components/ContactView";

export const metadata: Metadata = {
  title: "Contact - Margot - Minimal Portfolio Template",
};

export default function ContactPage() {
  return <ContactView />;
}
