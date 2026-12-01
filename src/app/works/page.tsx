import type { Metadata } from "next";
import { StandalonePageShell } from "@/components/StandalonePageShell";

export const metadata: Metadata = {
  title: "Our Works — OTTO LBS",
  description:
    "Interactive case studies and live sandboxes from OTTO LBS — Pulse Commerce OS, NovaMed Smart Desk, ApexOps, and Kinetix.",
};

export default function WorksPage() {
  return <StandalonePageShell pageId="works" />;
}
