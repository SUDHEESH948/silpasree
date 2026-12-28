import type { Metadata } from "next";
import { ensureSeeded } from "@backend/lib/seed";
import { WebsiteContent } from "@backend/models/WebsiteContent";
import { AboutClient } from "@/components/AboutClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Established in 1985 in Meenangadi, Wayanad, Kerala. Learn about Silpasree Engineers and Constructions, our traditional architects, structural engineers, vision, and values.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  await ensureSeeded();
  const doc = await WebsiteContent.findOne({
    sectionKey: "about",
    published: true,
  }).lean();

  return <AboutClient content={JSON.parse(JSON.stringify(doc?.data ?? {}))} />;
}
