const mongoose = require("mongoose");

const GallerySchema = new mongoose.Schema(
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
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin" },
  },
  { timestamps: true, collection: "mediaassets" }
);

module.exports = mongoose.models.Gallery || mongoose.model("Gallery", GallerySchema);
