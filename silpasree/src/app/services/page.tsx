import type { Metadata } from "next";
import { ensureSeeded } from "@backend/lib/seed";
import { Service } from "@backend/models/Service";
import { ServicesClient } from "@/components/ServicesClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Residential construction, traditional Kerala homes, Nalukettu homes, commercial buildings, architectural design, structural engineering, and traditional woodwork in Wayanad.",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage() {
  try {
    await ensureSeeded();
    const services = await Service.find({ published: true })
      .sort({ displayOrder: 1, createdAt: 1 })
      .lean();

    return <ServicesClient services={JSON.parse(JSON.stringify(services))} />;
  } catch {
    return <ServicesClient services={[]} />;
  }
}
