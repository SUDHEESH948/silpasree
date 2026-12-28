import {
  ensureSeeded,
  FALLBACK_HOME_CONTENT,
  FALLBACK_SETTINGS,
} from "@backend/lib/seed";
import { Service } from "@backend/models/Service";
import { Project } from "@backend/models/Project";
import { Testimonial } from "@backend/models/Testimonial";
import { WebsiteContent } from "@backend/models/WebsiteContent";
import { SiteSettings } from "@backend/models/SiteSettings";
import { MediaAsset } from "@backend/models/MediaAsset";
import { HomeClient } from "@/components/HomeClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  try {
    await ensureSeeded();

    const [contentDoc, services, projects, testimonials, settings, galleryAssets] =
      await Promise.all([
        WebsiteContent.findOne({ sectionKey: "home", published: true }).lean(),
        Service.find({ published: true }).sort({ displayOrder: 1 }).lean(),
        Project.find({ published: true, featured: true })
          .sort({ displayOrder: 1 })
          .limit(4)
          .lean(),
        Testimonial.find({ published: true })
          .sort({ displayOrder: 1 })
          .limit(3)
          .lean(),
        SiteSettings.findOne({ key: "main" }).lean(),
        MediaAsset.find().sort({ createdAt: -1 }).lean(),
      ]);

    return (
      <HomeClient
        content={JSON.parse(
          JSON.stringify(contentDoc?.data ?? FALLBACK_HOME_CONTENT)
        )}
        services={JSON.parse(JSON.stringify(services))}
        projects={JSON.parse(JSON.stringify(projects))}
        testimonials={JSON.parse(JSON.stringify(testimonials))}
        galleryAssets={JSON.parse(JSON.stringify(galleryAssets))}
        settings={JSON.parse(JSON.stringify(settings ?? FALLBACK_SETTINGS))}
      />
    );
  } catch {
    return (
      <HomeClient
        content={FALLBACK_HOME_CONTENT}
        services={[]}
        projects={[]}
        testimonials={[]}
        galleryAssets={[]}
        settings={FALLBACK_SETTINGS}
      />
    );
  }
}
