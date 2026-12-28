const mongoose = require("mongoose");

const TestimonialSchema = new mongoose.Schema(
  {
    clientName: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    projectType: { type: String, required: true, trim: true },
    quote: { type: String, required: true, trim: true },
    rating: { type: Number, min: 1, max: 5, default: 5 },
    published: { type: Boolean, default: true, index: true },
    displayOrder: { type: Number, default: 0, index: true },
  },
  { timestamps: true, collection: "testimonials" }
);

module.exports =
  mongoose.models.Testimonial || mongoose.model("Testimonial", TestimonialSchema);
