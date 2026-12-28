"use client";

import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { AutoRefresh } from "@/components/AutoRefresh";

interface SettingsDTO {
  companyName: string;
  addressLines: string[];
  phone: string;
  whatsappNumber: string;
  email: string;
  workingHours: string;
  googleMapsEmbedUrl: string;
}

export function ContactClient({
  settings,
  prefilledService,
}: {
  settings: SettingsDTO;
  prefilledService: string;
}) {
  const whatsappClean = (settings.whatsappNumber || "919000000000").replace(
    /\D/g,
    ""
  );
  const whatsappHref = `https://wa.me/${whatsappClean}?text=${encodeURIComponent(
    "Hello Silpasree Engineers and Constructions, I would like to discuss a construction project."
  )}`;

  return (
    <main className="subpage" id="top">
      <AutoRefresh />
      <SiteHeader activePath="/contact" />

      {/* 1. Contact Hero */}
      <section className="sub-hero">
        <p className="eyebrow light">
          <span /> CONTACT · MEENANGADI POST, WAYANAD, KERALA
        </p>
        <h1>Let’s build something meaningful together.</h1>
        <p>
          Tell us about your dream home, Nalukettu residence, or commercial
          project. Visit our office in Meenangadi, Wayanad, or submit your
          enquiry below.
        </p>
      </section>

      {/* 2, 3, 4, 6, 7. Company Info, Office Location, WhatsApp, Business Hours & Form */}
      <section className="sub-content wide-container contact-page-grid">
        <div className="contact-info">
          <p className="eyebrow">
            <span /> OFFICE &amp; CONSULTATION
          </p>
          <h2>
            Visit or <em>write to us.</em>
          </h2>

          <div className="contact-detail">
            <span>
              <MapPin size={13} /> OFFICE LOCATION
            </span>
            <p>
              {settings.addressLines.map((line, i) => (
                <span key={line}>
                  {line}
                  {i < settings.addressLines.length - 1 && <br />}
                </span>
              ))}
            </p>
          </div>

          <div className="contact-detail">
            <span>
              <Phone size={13} /> PHONE
            </span>
            <p>{settings.phone}</p>
          </div>

          <div className="contact-detail">
            <span>
              <Mail size={13} /> EMAIL
            </span>
            <p>{settings.email}</p>
          </div>

          <div className="contact-detail">
            <span>
              <Clock size={13} /> BUSINESS HOURS
            </span>
            <p>{settings.workingHours}</p>
          </div>

          <div className="whatsapp-cta-wrap">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-whatsapp"
            >
              <MessageCircle size={17} /> Chat on WhatsApp
            </a>
          </div>
        </div>

        <EnquiryForm
          defaultConstructionType={prefilledService}
          sourcePage="contact"
        />
      </section>

      {/* 5. Google Maps Embed */}
      <section className="map-section wide-container">
        <p className="eyebrow">
          <span /> FIND US IN WAYANAD
        </p>
        <div className="map-frame">
          <iframe
            title="Silpasree Engineers and Constructions — Meenangadi, Wayanad"
            src={
              settings.googleMapsEmbedUrl ||
              "https://www.google.com/maps?q=Meenangadi,Wayanad,Kerala&output=embed"
            }
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>

      {/* 8. Footer */}
      <SiteFooter />
    </main>
  );
}
