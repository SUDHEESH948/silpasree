const mongoose = require("mongoose");

const ProjectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true, index: true },
    category: {
      type: String,
      enum: [
        "Traditional Kerala Homes",
        "Nalukettu Homes",
        "Tharavadu Homes",
        "Contemporary Residences",
        "Commercial Buildings",
        "Ongoing Projects",
      ],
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
  { timestamps: true, collection: "projects" }
);

module.exports = mongoose.models.Project || mongoose.model("Project", ProjectSchema);
