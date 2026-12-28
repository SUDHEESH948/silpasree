"use client";

import { FormEvent, useEffect, useState } from "react";
import { ArrowUpRight, CheckCircle2, AlertCircle } from "lucide-react";

interface EnquiryFormProps {
  defaultConstructionType?: string;
  sourcePage?: string;
}

export function EnquiryForm({
  defaultConstructionType = "",
  sourcePage = "contact",
}: EnquiryFormProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [projectLocation, setProjectLocation] = useState("");
  const [constructionType, setConstructionType] = useState(
    defaultConstructionType
  );
  const [budget, setBudget] = useState("");
  const [plotAvailability, setPlotAvailability] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
    referenceId?: string;
  } | null>(null);

  useEffect(() => {
    if (defaultConstructionType) {
      setConstructionType(defaultConstructionType);
    }
  }, [defaultConstructionType]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          email,
          projectLocation,
          constructionType,
          budget,
          plotAvailability,
          message,
          website,
          sourcePage,
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        setFeedback({
          type: "error",
          text: data.error || "Unable to submit your enquiry. Please try again.",
        });
        return;
      }

      setFeedback({
        type: "success",
        text:
          data.message ||
          "Thank you. Your enquiry has been received by our team.",
        referenceId: data.referenceId,
      });

      setFullName("");
      setPhone("");
      setEmail("");
      setProjectLocation("");
      setConstructionType("");
      setBudget("");
      setPlotAvailability("");
      setMessage("");
    } catch {
      setFeedback({
        type: "error",
        text: "Network error while sending your enquiry. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      {/* Honeypot field hidden from users */}
      <input
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        style={{ position: "absolute", left: "-9999px", opacity: 0 }}
        aria-hidden="true"
      />

      <div className="form-row">
        <label>
          FULL NAME *
          <input
            name="fullName"
            placeholder="Your full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
        </label>
        <label>
          PHONE NUMBER *
          <input
            name="phone"
            type="tel"
            placeholder="+91"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </label>
      </div>

      <div className="form-row">
        <label>
          EMAIL ADDRESS
          <input
            name="email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label>
          PROJECT LOCATION
          <input
            name="projectLocation"
            placeholder="Town / district in Kerala"
            value={projectLocation}
            onChange={(e) => setProjectLocation(e.target.value)}
          />
        </label>
      </div>

      <div className="form-row">
        <label>
          CONSTRUCTION TYPE
          <select
            name="constructionType"
            value={constructionType}
            onChange={(e) => setConstructionType(e.target.value)}
          >
            <option value="">Select a service / type</option>
            <option value="Residential Building Construction">
              Residential Building Construction
            </option>
            <option value="Traditional Kerala Home Construction">
              Traditional Kerala Home Construction
            </option>
            <option value="Nalukettu Homes">Nalukettu Homes</option>
            <option value="Commercial Building Construction">
              Commercial Building Construction
            </option>
            <option value="Architectural Design and Planning">
              Architectural Design and Planning
            </option>
            <option value="Structural Engineering">Structural Engineering</option>
            <option value="Traditional Woodwork">Traditional Woodwork</option>
            <option value="Complete Construction Solutions">
              Complete Construction Solutions
            </option>
          </select>
        </label>

        <label>
          APPROXIMATE BUDGET
          <select
            name="budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
          >
            <option value="">Select approximate budget</option>
            <option value="₹25 Lakhs – ₹50 Lakhs">₹25 Lakhs – ₹50 Lakhs</option>
            <option value="₹50 Lakhs – ₹1 Crore">₹50 Lakhs – ₹1 Crore</option>
            <option value="₹1 Crore – ₹2 Crore">₹1 Crore – ₹2 Crore</option>
            <option value="Above ₹2 Crore">Above ₹2 Crore</option>
            <option value="To be discussed">To be discussed</option>
          </select>
        </label>
      </div>

      <label>
        PLOT AVAILABILITY
        <select
          name="plotAvailability"
          value={plotAvailability}
          onChange={(e) => setPlotAvailability(e.target.value)}
        >
          <option value="">Select plot status</option>
          <option value="Plot owned in Wayanad">Plot owned in Wayanad</option>
          <option value="Plot owned elsewhere in Kerala">
            Plot owned elsewhere in Kerala
          </option>
          <option value="Looking for land / site">
            Looking for land / site
          </option>
          <option value="Renovation / extension of existing building">
            Renovation / extension of existing building
          </option>
        </select>
      </label>

      <label>
        MESSAGE
        <textarea
          name="message"
          rows={3}
          placeholder="Tell us about your requirements, preferred architectural style, or timeline…"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </label>

      <button
        className="button button-gold form-submit"
        type="submit"
        disabled={submitting}
      >
        {submitting ? "Submitting enquiry..." : "Send your enquiry"}
        <ArrowUpRight size={16} />
      </button>

      {feedback && (
        <div
          className={
            feedback.type === "success"
              ? "form-feedback success"
              : "form-feedback error"
          }
          role="status"
        >
          {feedback.type === "success" ? (
            <CheckCircle2 size={18} />
          ) : (
            <AlertCircle size={18} />
          )}
          <div>
            <p>{feedback.text}</p>
            {feedback.referenceId && (
              <p className="ref-badge">
                Reference ID: <strong>{feedback.referenceId}</strong>
              </p>
            )}
          </div>
        </div>
      )}
    </form>
  );
}
