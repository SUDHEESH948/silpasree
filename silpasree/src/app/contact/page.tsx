import type { Metadata } from "next";
import { ensureSeeded } from "@backend/lib/seed";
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
  await ensureSeeded();
  const [settings, resolvedParams] = await Promise.all([
    SiteSettings.findOne({ key: "main" }).lean(),
    searchParams,
  ]);

  return (
    <ContactClient
      prefilledService={resolvedParams.service || ""}
      settings={JSON.parse(
        JSON.stringify(
          settings ?? {
            companyName: "Silpasree Engineers and Constructions",
            addressLines: [
              "Silpasree Engineers and Constructions",
              "Meenangadi Post",
              "Wayanad, Kerala, India",
            ],
            phone: "+91 [Phone Number to be Updated]",
            whatsappNumber: "919000000000",
            email: "info@silpasreeconstructions.com",
            workingHours: "Monday – Saturday: 9:00 AM – 6:00 PM",
            googleMapsEmbedUrl:
              "https://www.google.com/maps?q=Meenangadi,Wayanad,Kerala&output=embed",
          }
        )
      )}
    />
  );
}
