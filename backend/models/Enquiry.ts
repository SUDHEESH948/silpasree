import mongoose, { Schema, type Document, type Model } from "mongoose";
import { ENQUIRY_STATUSES, type EnquiryStatus } from "../lib/constants";

export { ENQUIRY_STATUSES, type EnquiryStatus };

export interface IEnquiry extends Document {
  referenceId: string;
  fullName: string;
  phone: string;
  email: string;
  projectLocation: string;
  constructionType: string;
  budget: string;
  plotAvailability: string;
  message: string;
  status: EnquiryStatus;
  internalNotes: string;
  sourcePage: string;
  createdAt: Date;
  updatedAt: Date;
}

const EnquirySchema = new Schema<IEnquiry>(
  {
    referenceId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true,
    },
    fullName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, default: "", trim: true },
    projectLocation: { type: String, default: "", trim: true },
    constructionType: { type: String, default: "", trim: true },
    budget: { type: String, default: "", trim: true },
    plotAvailability: { type: String, default: "", trim: true },
    message: { type: String, default: "", trim: true },
    status: {
      type: String,
      enum: ENQUIRY_STATUSES,
      default: "New",
      index: true,
    },
    internalNotes: { type: String, default: "", trim: true },
    sourcePage: { type: String, default: "contact", trim: true },
  },
  { timestamps: true }
);

export const Enquiry: Model<IEnquiry> =
  mongoose.models.Enquiry ||
  mongoose.model<IEnquiry>("Enquiry", EnquirySchema);
