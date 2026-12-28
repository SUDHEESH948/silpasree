import mongoose, { Schema, type Document, type Model } from "mongoose";
import { PROJECT_CATEGORIES, type ProjectCategory } from "../lib/constants";

export { PROJECT_CATEGORIES, type ProjectCategory };

export interface IProject extends Document {
  title: string;
  slug: string;
  category: ProjectCategory;
  location: string;
  architecturalStyle: string;
  completionYear: string;
  status: "Completed" | "Ongoing" | "Concept";
  description: string;
  coverImage: string;
  galleryImages: string[];
  featured: boolean;
  published: boolean;
  displayOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema = new Schema<IProject>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true, index: true },
    category: {
      type: String,
      enum: PROJECT_CATEGORIES,
      required: true,
      index: true,
    },
    location: { type: String, required: true, trim: true },
    architecturalStyle: { type: String, required: true, trim: true },
    completionYear: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ["Completed", "Ongoing", "Concept"],
      default: "Completed",
      index: true,
    },
    description: { type: String, required: true, trim: true },
    coverImage: { type: String, required: true, trim: true },
    galleryImages: { type: [String], default: [] },
    featured: { type: Boolean, default: false },
    published: { type: Boolean, default: true, index: true },
    displayOrder: { type: Number, default: 0, index: true },
  },
  { timestamps: true }
);

export const Project: Model<IProject> =
  mongoose.models.Project ||
  mongoose.model<IProject>("Project", ProjectSchema);
