"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Star, MapPin, Phone, Mail } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { EnquiryForm } from "@/components/EnquiryForm";
import { AutoRefresh } from "@/components/AutoRefresh";

interface ServiceDTO {
  _id: string;
  number: string;
  title: string;
  summary: string;
  image: string;
}

interface ProjectDTO {
  _id: string;
  title: string;
  category: string;
  location: string;
  coverImage: string;
  description: string;
}

interface TestimonialDTO {
  _id: string;
  clientName: string;
  location: string;
  projectType: string;
  quote: string;
  rating: number;
}

interface HomeContentDTO {
  heroEyebrow: string;
  heroHeadline: string;
  heroSubcopy: string;
  heroImage: string;
  heroImages?: string[];
  introEyebrow: string;
  introTitle: string;
  introParagraph1: string;
  introParagraph2: string;
  introImage: string;
  introImages?: string[];
  stats: { value: string; label: string }[];
  specializations: { num: string; title: string; desc: string; image: string }[];
  processSteps: { step: string; title: string; desc: string }[];
  whyChoose: string[];
}

interface SettingsDTO {
  addressLines: string[];
  phone: string;
  email: string;
  whatsappNumber: string;
}

interface GalleryAssetDTO {
  _id: string;
  title: string;
  url: string;
  mediaType?: "image" | "video";
  category: string;
}

export function HomeClient({
  content,
  services,
  projects,
  testimonials,
  galleryAssets = [],
  settings,
}: {
  content: HomeContentDTO;
  services: ServiceDTO[];
  projects: ProjectDTO[];
  testimonials: TestimonialDTO[];
  galleryAssets?: GalleryAssetDTO[];
  settings: SettingsDTO;
}) {
  const heroSlides =
    Array.isArray(content.heroImages) && content.heroImages.length > 0
      ? content.heroImages
      : [content.heroImage || "/images/intro-interior.jpg"];
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    if (heroSlides.length <= 1) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  return (
    <main id="top">
      <AutoRefresh />
      <SiteHeader activePath="/" variant="hero" />

      {/* 1 & 2. Hero with Traditional Kerala Photography Slideshow (2s interval) & Headline */}
      <section className="hero" style={{ overflow: "hidden" }}>
        {heroSlides.map((imgUrl, idx) => (
          <div
            key={`${imgUrl}-${idx}`}
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: `linear-gradient(90deg, rgba(16,16,16,.84) 0%, rgba(16,16,16,.48) 55%, rgba(16,16,16,.18) 100%), linear-gradient(0deg, rgba(16,16,16,.42), transparent 45%), url('${imgUrl}')`,
              backgroundSize: "cover",
              backgroundPosition: "center 55%",
              opacity: idx === slideIndex % heroSlides.length ? 1 : 0,
              transition: "opacity 0.7s ease-in-out",
              zIndex: 0,
            }}
          />
        ))}
        <motion.div
          className="hero-content"
          style={{ position: "relative", zIndex: 2 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <p className="eyebrow light">
            <span /> {content.heroEyebrow}
          </p>
          <h1>
            Building Dreams.
            <br />
            Preserving Traditions.
            <br />
            <em>Creating Legacies.</em>
          </h1>
          <p className="hero-copy">{content.heroSubcopy}</p>
          <div className="hero-actions">
            <Link className="button button-gold" href="/projects">
              Explore our work <ArrowUpRight size={15} />
            </Link>
            <Link className="button button-ghost" href="/contact">
              Start a conversation <ArrowUpRight size={15} />
            </Link>
          </div>
        </motion.div>
        <a className="scroll-cue" href="#about">
          <span /> SCROLL TO DISCOVER
        </a>
        <div className="hero-side">
          WHERE TRADITION MEETS ENGINEERING EXCELLENCE
        </div>
      </section>

      {/* 3. Company Introduction */}
      <section className="intro section-pad" id="about">
        <div className="intro-image image-frame">
          <img
            src={content.introImage || "/image2.png"}
            alt="Traditional Kerala Nalukettu central courtyard by Silpasree"
          />
          <span className="image-note">A place to belong, built to last.</span>
        </div>
        <div className="intro-text">
          <p className="eyebrow">
            <span /> {content.introEyebrow}
          </p>
          <h2>
            Four decades of
            <br />
            <em>building trust.</em>
          </h2>
          <p className="body-copy">{content.introParagraph1}</p>
          <p className="body-copy">{content.introParagraph2}</p>
          <Link className="text-link" href="/about">
            Discover our story <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>

      {/* 4. Established in 1985 Highlight */}
      <section className="facts">
        {content.stats.map((stat, idx) => (
          <div className="fact-group" key={stat.label}>
            {idx > 0 && <i />}
            <div>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          </div>
        ))}
      </section>

      {/* 5. Architectural Specializations */}
      <section className="expertise section-pad" id="specializations">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span /> ARCHITECTURAL SPECIALIZATIONS
            </p>
            <h2>
              Made of place.
              <br />
              <em>Made to last.</em>
            </h2>
          </div>
          <p className="body-copy heading-aside">
            The character of Kerala, brought to life with thoughtful design and
            the confidence of sound engineering.
          </p>
        </div>
        <div className="expertise-grid">
          {content.specializations.map((item) => (
            <Link className="expertise-card" href="/projects" key={item.title}>
              <div className="card-image">
                <img src={item.image} alt={item.title} loading="lazy" />
                <span className="card-num">{item.num}</span>
                <span className="card-arrow">
                  <ArrowUpRight size={14} />
                </span>
              </div>
              <div className="card-copy">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. Our Services Overview (Dynamic from MongoDB) */}
      <section className="services section-pad" id="services">
        <div className="section-heading">
          <div>
            <p className="eyebrow light">
              <span /> WHAT WE DO
            </p>
            <h2>
              Care in every
              <br />
              <em>considered detail.</em>
            </h2>
          </div>
          <p className="body-copy heading-aside light-copy">
            Comprehensive solutions under one roof—from architectural planning
            to structural engineering and complete construction.
          </p>
        </div>
        <div className="service-list">
          {services.slice(0, 6).map((svc) => (
            <Link
              className="service-row"
              href={`/contact?service=${encodeURIComponent(svc.title)}`}
              key={svc._id}
            >
              <span className="service-num">{svc.number}</span>
              <h3>{svc.title}</h3>
              <p>{svc.summary}</p>
              <span className="service-arrow">
                <ArrowUpRight size={16} />
              </span>
            </Link>
          ))}
        </div>
        <div className="section-footer-cta">
          <Link className="button button-gold" href="/services">
            Explore all services <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>

      {/* 7. Featured Construction Projects (Dynamic from MongoDB) */}
      <section className="projects section-pad" id="projects">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span /> FEATURED PROJECTS
            </p>
            <h2>
              Spaces with
              <br />
              <em>a sense of soul.</em>
            </h2>
          </div>
          <p className="body-copy heading-aside">
            Traditional Kerala homes, Nalukettu courtyards, and contemporary
            residences across Wayanad.
          </p>
        </div>
        <div className="featured-projects-grid">
          {projects.slice(0, 4).map((project) => (
            <Link
              className="project-card"
              href="/projects"
              key={project._id}
            >
              <div className="project-image">
                <img
                  src={project.coverImage}
                  alt={project.title}
                  loading="lazy"
                />
                <span className="project-placeholder">
                  {project.category.toUpperCase()}
                </span>
              </div>
              <div className="project-meta">
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.location}</p>
                </div>
                <span>VIEW PORTFOLIO</span>
              </div>
            </Link>
          ))}
        </div>
        <div className="project-note">
          <span className="gold-rule" />
          <p>
            Every home holds a story. We’d love to help shape yours.
          </p>
          <Link className="text-link" href="/projects">
            Browse full portfolio <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>

      {/* 8. Traditional Craftsmanship and Materials */}
      <section className="craft section-pad">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span /> TRADITIONAL CRAFTSMANSHIP &amp; MATERIALS
            </p>
            <h2>
              Tradition, by
              <br />
              <em>hand and heart.</em>
            </h2>
          </div>
          <p className="body-copy heading-aside">
            Seasoned teakwood, laterite stone, Mangalore clay tiles, and the
            quiet artistry of craft passed down through generations.
          </p>
        </div>
        <div className="craft-gallery">
          <figure className="craft-tall">
            <img
              src="/image2.png"
              alt="Carved teak pillars and Nadumuttam courtyard craft"
              loading="lazy"
            />
            <figcaption>Nalukettu courtyard &amp; timber craft</figcaption>
          </figure>
          <figure>
            <img
              src="/image1.png"
              alt="Traditional sloped Mangalore clay-tiled roof"
              loading="lazy"
            />
            <figcaption>Clay tiles &amp; pitched roof geometry</figcaption>
          </figure>
          <figure>
            <img
              src="/images/intro-interior.jpg"
              alt="Coffered wooden ceiling and charupadi verandah"
              loading="lazy"
            />
            <figcaption>Coffered ceilings &amp; charupadi</figcaption>
          </figure>
        </div>

        {galleryAssets.length > 0 && (
          <div className="home-gallery-block">
            <p className="eyebrow" style={{ marginTop: 48 }}>
              <span /> GALLERY &amp; SITE VIDEOS
            </p>
            <div className="home-gallery-grid">
              {galleryAssets.map((asset) => {
                const isVideo =
                  asset.mediaType === "video" ||
                  /\.(mp4|webm|mov|ogg)(\?|$)/i.test(asset.url);
                return (
                  <figure className="home-gallery-item" key={asset._id}>
                    {isVideo ? (
                      <video
                        src={asset.url}
                        controls
                        playsInline
                        preload="metadata"
                      />
                    ) : (
                      <img src={asset.url} alt={asset.title} loading="lazy" />
                    )}
                    <figcaption>{asset.title}</figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* 9. Why Choose Silpasree? */}
      <section className="why section-pad">
        <div className="why-title">
          <p className="eyebrow light">
            <span /> WHY CHOOSE SILPASREE
          </p>
          <h2>
            Rooted in trust.
            <br />
            <em>Built with purpose.</em>
          </h2>
          <p>
            Good work begins with listening and lasts through engineering care.
          </p>
        </div>
        <div className="why-list">
          {content.whyChoose.map((item, i) => (
            <div key={item}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              {item}
              <b>
                <ArrowUpRight size={14} />
              </b>
            </div>
          ))}
        </div>
      </section>

      {/* 10. Our Construction Process */}
      <section className="process-section section-pad">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span /> OUR CONSTRUCTION PROCESS
            </p>
            <h2>
              From first sketch
              <br />
              <em>to lasting home.</em>
            </h2>
          </div>
        </div>
        <div className="process-grid">
          {content.processSteps.map((step) => (
            <div className="process-card" key={step.step}>
              <span className="process-step">{step.step}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Customer Testimonials (Dynamic from MongoDB) */}
      <section className="testimonials-section section-pad">
        <div className="section-heading">
          <div>
            <p className="eyebrow light">
              <span /> CLIENT STORIES
            </p>
            <h2>
              Trusted by families
              <br />
              <em>across Wayanad.</em>
            </h2>
          </div>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <blockquote className="testimonial-card" key={t._id}>
              <div className="stars" aria-label={`${t.rating} out of 5 stars`}>
                {Array.from({ length: t.rating }).map((_, idx) => (
                  <Star key={idx} size={14} fill="#D6AE50" color="#D6AE50" />
                ))}
              </div>
              <p className="quote-text">&ldquo;{t.quote}&rdquo;</p>
              <footer>
                <strong>{t.clientName}</strong>
                <span>
                  {t.projectType} · {t.location}
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* 12. Final Consultation CTA & Quick Enquiry */}
      <section className="contact section-pad" id="contact">
        <div className="contact-info">
          <p className="eyebrow">
            <span /> BEGIN WITH A CONVERSATION
          </p>
          <h2>
            Let’s build
            <br />
            <em>something meaningful.</em>
          </h2>
          <p className="body-copy">
            Tell us a little about what you have in mind. Our architects and
            structural engineers in Meenangadi, Wayanad will be glad to guide
            you.
          </p>
          <div className="contact-detail">
            <span>
              <MapPin size={12} /> VISIT
            </span>
            <p>{settings.addressLines.join(", ")}</p>
          </div>
          <div className="contact-detail">
            <span>
              <Phone size={12} /> CALL / WHATSAPP
            </span>
            <p>{settings.phone}</p>
          </div>
          <div className="contact-detail">
            <span>
              <Mail size={12} /> EMAIL
            </span>
            <p>{settings.email}</p>
          </div>
        </div>
        <EnquiryForm sourcePage="home" />
      </section>

      {/* 13. Footer */}
      <SiteFooter />
    </main>
  );
}
