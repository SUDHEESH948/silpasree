"use client";

import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Compass, Award, Users } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { AutoRefresh } from "@/components/AutoRefresh";

interface AboutContentDTO {
  eyebrow: string;
  headline: string;
  subheadline: string;
  paragraphs: string[];
  vision: string;
  mission: string;
  philosophy: string;
  values: string[];
  teamHighlights: { title: string; desc: string }[];
}

export function AboutClient({ content }: { content: AboutContentDTO }) {
  return (
    <main className="subpage" id="top">
      <AutoRefresh />
      <SiteHeader activePath="/about" />

      {/* 1. About Hero Banner */}
      <section className="sub-hero">
        <p className="eyebrow light">
          <span /> {content.eyebrow}
        </p>
        <h1>{content.headline}</h1>
        <p>{content.subheadline}</p>
      </section>

      <section className="sub-content wide-container">
        {/* 2 & 3. Company History Since 1985 + Complete Company Introduction */}
        <div className="about-intro-split">
          <div className="about-story">
            <p className="eyebrow">
              <span /> COMPANY HISTORY SINCE 1985
            </p>
            <h2>Four decades of Wayanad craft &amp; engineering.</h2>
            {content.paragraphs.map((paragraph) => (
              <p className="body-copy about-paragraph" key={paragraph}>
                {paragraph}
              </p>
            ))}
          </div>
          <div className="about-visual-stack">
            <img
              src="/image1.png"
              alt="Traditional Kerala home built in heritage style"
              className="about-feature-img"
            />
            <img
              src="/image2.png"
              alt="Traditional Nalukettu central courtyard"
              className="about-feature-img"
            />
          </div>
        </div>

        {/* 4 & 5. Vision, Mission & Philosophy */}
        <div className="sub-cards-grid three-col">
          <div className="sub-card">
            <span className="sub-card-num">
              <Compass size={16} /> OUR VISION
            </span>
            <h3>Enduring Spaces</h3>
            <p>{content.vision}</p>
          </div>
          <div className="sub-card">
            <span className="sub-card-num">
              <ShieldCheck size={16} /> OUR MISSION
            </span>
            <h3>Tradition &amp; Standards</h3>
            <p>{content.mission}</p>
          </div>
          <div className="sub-card">
            <span className="sub-card-num">
              <Award size={16} /> OUR PHILOSOPHY
            </span>
            <h3>Legacy Over Structure</h3>
            <p>{content.philosophy}</p>
          </div>
        </div>

        {/* 6 & 7. Traditional Architectural Expertise + Experienced Architects & Structural Engineers */}
        <div className="about-team-section">
          <p className="eyebrow">
            <span /> TRADITIONAL ARCHITECTS &amp; STRUCTURAL ENGINEERS
          </p>
          <h2>Experience across heritage craft and modern engineering.</h2>
          <div className="sub-cards-grid three-col">
            {content.teamHighlights.map((team, idx) => (
              <div className="sub-card dark-card" key={team.title}>
                <span className="sub-card-num">
                  <Users size={15} /> 0{idx + 1}
                </span>
                <h3>{team.title}</h3>
                <p>{team.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 8 & 9. Quality Commitment & Company Values */}
        <div className="commitment-strip">
          <p className="eyebrow">
            <span /> QUALITY COMMITMENT &amp; VALUES
          </p>
          <div className="commitment-tags">
            {content.values.map((val) => (
              <span key={val}>{val}</span>
            ))}
          </div>
          <p className="body-copy">
            Office: Silpasree Engineers and Constructions, Meenangadi Post,
            Wayanad, Kerala, India.
          </p>
        </div>

        {/* 10. Contact & Cross-page CTAs */}
        <div className="about-cta-row">
          <Link href="/services" className="button button-gold">
            Explore our services <ArrowUpRight size={15} />
          </Link>
          <Link href="/projects" className="button button-dark-outline">
            View project portfolio <ArrowUpRight size={15} />
          </Link>
          <Link href="/contact" className="button button-dark-outline">
            Contact our Wayanad office <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
