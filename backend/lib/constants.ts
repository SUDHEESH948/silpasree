export const PROJECT_CATEGORIES = [
  "Traditional Kerala Homes",
  "Nalukettu Homes",
  "Tharavadu Homes",
  "Contemporary Residences",
  "Commercial Buildings",
  "Ongoing Projects",
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export const ENQUIRY_STATUSES = [
  "New",
  "Contacted",
  "In Discussion",
  "Site Visit Scheduled",
  "Proposal Sent",
  "Converted",
  "Closed",
] as const;

export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];
