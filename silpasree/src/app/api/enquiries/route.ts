import { NextRequest, NextResponse } from "next/server";
import { ensureSeeded } from "@backend/lib/seed";
import { checkRateLimit } from "@backend/lib/rateLimit";
import { sendEnquiryNotification } from "@backend/lib/mailer";
import { Enquiry } from "@backend/models/Enquiry";

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "local";
    const rate = checkRateLimit(`enquiry:${ip}`, 8, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many enquiries sent. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Honeypot spam protection
    if (body.website && String(body.website).trim() !== "") {
      return NextResponse.json(
        {
          message: "Thank you for contacting Silpasree Engineers and Constructions.",
          referenceId: "SILP-OK",
        },
        { status: 201 }
      );
    }

    const fullName = String(body.fullName ?? body.name ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const email = String(body.email ?? "").trim();
    const projectLocation = String(
      body.projectLocation ?? body.location ?? ""
    ).trim();
    const constructionType = String(body.constructionType ?? "").trim();
    const budget = String(body.budget ?? "").trim();
    const plotAvailability = String(body.plotAvailability ?? "").trim();
    const message = String(body.message ?? body.description ?? "").trim();
    const sourcePage = String(body.sourcePage ?? "contact").trim();

    if (!fullName || fullName.length < 2) {
      return NextResponse.json(
        { error: "Please enter your full name." },
        { status: 400 }
      );
    }
    if (!phone || phone.replace(/\D/g, "").length < 7) {
      return NextResponse.json(
        { error: "Please enter a valid phone number." },
        { status: 400 }
      );
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    await ensureSeeded();

    const referenceId = `SILP-${Date.now().toString(36).toUpperCase()}`;
    const created = await Enquiry.create({
      referenceId,
      fullName,
      phone,
      email,
      projectLocation,
      constructionType,
      budget,
      plotAvailability,
      message,
      status: "New",
      sourcePage,
    });

    await sendEnquiryNotification({
      referenceId,
      fullName,
      phone,
      email,
      projectLocation,
      constructionType,
      budget,
      plotAvailability,
      message,
    }).catch(() => {});

    return NextResponse.json(
      {
        message:
          "Thank you. Your enquiry has been saved and our team in Wayanad will contact you shortly.",
        referenceId: created.referenceId,
        enquiry: {
          id: String(created._id),
          referenceId: created.referenceId,
          fullName: created.fullName,
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to process enquiry. Please check your details and try again." },
      { status: 400 }
    );
  }
}
