import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IService extends Document {
  title: string;
  slug: string;
  number: string;
  summary: string;
  description: string;
  features: string[];
  image: string;
  images: string[];
  featured: boolean;
  published: boolean;
  displayOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

const ServiceSchema = new Schema<IService>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true, index: true },
    number: { type: String, required: true, trim: true },
    summary: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    features: { type: [String], default: [] },
    image: { type: String, default: "", trim: true },
    images: { type: [String], default: [] },
    featured: { type: Boolean, default: true },
    published: { type: Boolean, default: true, index: true },
    displayOrder: { type: Number, default: 0, index: true },
  },
  { timestamps: true }
);

export const Service: Model<IService> =
  mongoose.models.Service ||
  mongoose.model<IService>("Service", ServiceSchema);
