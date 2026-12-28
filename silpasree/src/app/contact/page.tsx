import type { Metadata } from "next";
import { ensureSeeded, FALLBACK_SETTINGS } from "@backend/lib/seed";
import { SiteSettings } from "@backend/models/SiteSettings";
import { ContactClient } from "@/components/ContactClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Silpasree Engineers and Constructions at Meenangadi Post, Wayanad, Kerala. Submit a project enquiry or reach us via WhatsApp.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const resolvedParams = await searchParams;
  try {
    await ensureSeeded();
    const settings = await SiteSettings.findOne({ key: "main" }).lean();

    return (
      <ContactClient
        prefilledService={resolvedParams.service || ""}
        settings={JSON.parse(JSON.stringify(settings ?? FALLBACK_SETTINGS))}
      />
    );
  } catch {
    return (
      <ContactClient
        prefilledService={resolvedParams.service || ""}
        settings={FALLBACK_SETTINGS}
      />
    );
  }
}
