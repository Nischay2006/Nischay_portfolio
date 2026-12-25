import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Nischay Mehta via email, LinkedIn, GitHub, LeetCode, or phone.",
};

export default function ContactPage() {
  return (
    <div className="pt-12">
      <Contact />
    </div>
  );
}
