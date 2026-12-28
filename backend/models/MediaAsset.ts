import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IMediaAsset extends Document {
  title: string;
  url: string;
  publicId: string;
  mediaType: "image" | "video";
  provider: "cloudinary" | "local";
  category: string;
  uploadedBy?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const MediaAssetSchema = new Schema<IMediaAsset>(
  {
    title: { type: String, required: true, trim: true },
    url: { type: String, required: true, trim: true },
    publicId: { type: String, required: true, trim: true },
    mediaType: {
      type: String,
      enum: ["image", "video"],
      default: "image",
      index: true,
    },
    provider: {
      type: String,
      enum: ["cloudinary", "local"],
      default: "local",
    },
    category: { type: String, default: "gallery", trim: true, index: true },
    uploadedBy: { type: Schema.Types.ObjectId, ref: "AdminUser" },
  },
  { timestamps: true }
);

export const MediaAsset: Model<IMediaAsset> =
  mongoose.models.MediaAsset ||
  mongoose.model<IMediaAsset>("MediaAsset", MediaAssetSchema);
