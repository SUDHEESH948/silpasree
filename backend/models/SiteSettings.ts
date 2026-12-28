import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface ISiteSettings extends Document {
  key: string;
  companyName: string;
  tagline: string;
  establishedYear: number;
  addressLines: string[];
  phone: string;
  whatsappNumber: string;
  email: string;
  workingHours: string;
  googleMapsEmbedUrl: string;
  instagramUrl: string;
  seoTitle: string;
  seoDescription: string;
  ogImage: string;
  createdAt: Date;
  updatedAt: Date;
}

const SiteSettingsSchema = new Schema<ISiteSettings>(
  {
    key: { type: String, default: "main", unique: true, index: true },
    companyName: { type: String, required: true, trim: true },
    tagline: { type: String, required: true, trim: true },
    establishedYear: { type: Number, default: 1985 },
    addressLines: { type: [String], default: [] },
    phone: { type: String, default: "", trim: true },
    whatsappNumber: { type: String, default: "", trim: true },
    email: { type: String, default: "", trim: true },
    workingHours: { type: String, default: "", trim: true },
    googleMapsEmbedUrl: { type: String, default: "", trim: true },
    instagramUrl: { type: String, default: "", trim: true },
    seoTitle: { type: String, default: "", trim: true },
    seoDescription: { type: String, default: "", trim: true },
    ogImage: { type: String, default: "/image1.png", trim: true },
  },
  { timestamps: true }
);

export const SiteSettings: Model<ISiteSettings> =
  mongoose.models.SiteSettings ||
  mongoose.model<ISiteSettings>("SiteSettings", SiteSettingsSchema);
