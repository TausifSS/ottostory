import type { Metadata } from "next";
import { StandalonePageShell } from "@/components/StandalonePageShell";

export const metadata: Metadata = {
  title: "Connect — OTTO LBS",
  description:
    "Start your project with OTTO LBS — interactive brief builder, WhatsApp, Email, and Instagram.",
};

export default function ConnectPage() {
  return <StandalonePageShell pageId="contact" />;
}
