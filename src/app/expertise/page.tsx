import type { Metadata } from "next";
import { StandalonePageShell } from "@/components/StandalonePageShell";

export const metadata: Metadata = {
  title: "Expertise — OTTO LBS",
  description:
    "Explore OTTO LBS capabilities: Website Development, WhatsApp Automation, AI Agents, Business Software, and Growth Solutions.",
};

export default function ExpertisePage() {
  return <StandalonePageShell pageId="expertise" />;
}
