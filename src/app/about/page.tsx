import type { Metadata } from "next";
import { StandalonePageShell } from "@/components/StandalonePageShell";

export const metadata: Metadata = {
  title: "About — OTTO LBS",
  description:
    "Inside the studio philosophy and four-phase workflow of OTTO LBS — Automate. Innovate. Elevate.",
};

export default function AboutPage() {
  return <StandalonePageShell pageId="about" />;
}
