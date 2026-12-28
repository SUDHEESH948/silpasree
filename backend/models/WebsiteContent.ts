import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IWebsiteContent extends Document {
  sectionKey: "home" | "about";
  data: Record<string, unknown>;
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const WebsiteContentSchema = new Schema<IWebsiteContent>(
  {
    sectionKey: {
      type: String,
      enum: ["home", "about"],
      required: true,
      unique: true,
      index: true,
    },
    data: { type: Schema.Types.Mixed, required: true },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const WebsiteContent: Model<IWebsiteContent> =
  mongoose.models.WebsiteContent ||
  mongoose.model<IWebsiteContent>("WebsiteContent", WebsiteContentSchema);
