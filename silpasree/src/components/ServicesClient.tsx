"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp, Check } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { AutoRefresh } from "@/components/AutoRefresh";

export interface ServiceItemDTO {
  _id: string;
  number: string;
  title: string;
  slug: string;
  summary: string;
  description: string;
  features: string[];
  image: string;
  images?: string[];
}

export function ServicesClient({ services }: { services: ServiceItemDTO[] }) {
  const [expandedId, setExpandedId] = useState<string | null>(
    services[0]?._id ?? null
  );
  const [slideTick, setSlideTick] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideTick((prev) => prev + 1);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="subpage" id="top">
      <AutoRefresh />
      <SiteHeader activePath="/services" />
      <section className="sub-hero">
        <p className="eyebrow light">
          <span /> OUR SERVICES · COMPREHENSIVE SOLUTIONS UNDER ONE ROOF
        </p>
        <h1>A considered approach, at every stage.</h1>
        <p>
          From initial planning and architectural design to structural
          engineering, traditional woodwork, and complete construction in
          Wayanad, Kerala.
        </p>
      </section>

      <section className="sub-content wide-container">
        <div className="services-cards-grid">
          {services.map((service) => {
            const isExpanded = expandedId === service._id;
            return (
              <article
                className="service-detail-card"
                id={service.slug}
                key={service._id}
              >
                <div className="service-card-image">
                  {(() => {
                    const imgs =
                      Array.isArray(service.images) && service.images.length > 0
                        ? service.images
                        : service.image
                          ? [service.image]
                          : ["/image1.png"];
                    const activeImg = imgs[slideTick % imgs.length];
                    return (
                      <img
                        src={activeImg}
                        alt={service.title}
                        loading="lazy"
                      />
                    );
                  })()}
                  <span className="service-card-num">{service.number}</span>
                </div>
                <div className="service-card-body">
                  <h2>{service.title}</h2>
                  <p className="service-card-summary">{service.summary}</p>
                  <p className="body-copy">{service.description}</p>

                  <button
                    type="button"
                    className="expand-toggle"
                    onClick={() =>
                      setExpandedId(isExpanded ? null : service._id)
                    }
                    aria-expanded={isExpanded}
                  >
                    {isExpanded ? "Hide key features" : "View key features"}
                    {isExpanded ? (
                      <ChevronUp size={15} />
                    ) : (
                      <ChevronDown size={15} />
                    )}
                  </button>

                  {isExpanded && (
                    <ul className="service-features-list">
                      {service.features.map((feat) => (
                        <li key={feat}>
                          <Check size={14} /> <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="service-card-actions">
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="button button-gold"
                    >
                      Enquire about this service <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
