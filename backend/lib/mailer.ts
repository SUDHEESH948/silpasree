import nodemailer from "nodemailer";

interface EnquiryEmailInput {
  referenceId: string;
  fullName: string;
  phone: string;
  email?: string;
  projectLocation?: string;
  constructionType?: string;
  budget?: string;
  plotAvailability?: string;
  message?: string;
}

export async function sendEnquiryNotification(
  enquiry: EnquiryEmailInput
): Promise<{ sent: boolean; reason?: string }> {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.ENQUIRY_NOTIFY_TO || user;

  if (!host || !user || !pass || !to) {
    return { sent: false, reason: "SMTP not configured" };
  }

  const transporter = nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT || 587),
    secure: Number(process.env.SMTP_PORT || 587) === 465,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: process.env.SMTP_FROM || user,
    to,
    subject: `New Enquiry [${enquiry.referenceId}] – ${enquiry.fullName}`,
    text: [
      `Reference ID: ${enquiry.referenceId}`,
      `Name: ${enquiry.fullName}`,
      `Phone: ${enquiry.phone}`,
      `Email: ${enquiry.email || "Not provided"}`,
      `Project Location: ${enquiry.projectLocation || "Not provided"}`,
      `Construction Type: ${enquiry.constructionType || "Not specified"}`,
      `Approximate Budget: ${enquiry.budget || "Not specified"}`,
      `Plot Availability: ${enquiry.plotAvailability || "Not specified"}`,
      `Message: ${enquiry.message || "None"}`,
    ].join("\n"),
  });

  return { sent: true };
}
