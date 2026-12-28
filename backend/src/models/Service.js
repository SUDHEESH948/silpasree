const mongoose = require("mongoose");

const ServiceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true, index: true },
    number: { type: String, required: true, trim: true },
    summary: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    features: { type: [String], default: [] },
    image: { type: String, required: true, trim: true },
    featured: { type: Boolean, default: true },
    published: { type: Boolean, default: true, index: true },
    displayOrder: { type: Number, default: 0, index: true },
  },
  { timestamps: true, collection: "services" }
);

module.exports = mongoose.models.Service || mongoose.model("Service", ServiceSchema);
