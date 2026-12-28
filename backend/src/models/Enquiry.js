const mongoose = require("mongoose");

const EnquirySchema = new mongoose.Schema(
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
      enum: [
        "New",
        "Contacted",
        "In Discussion",
        "Site Visit Scheduled",
        "Proposal Sent",
        "Converted",
        "Closed",
      ],
      default: "New",
      index: true,
    },
    internalNotes: { type: String, default: "", trim: true },
    sourcePage: { type: String, default: "contact", trim: true },
  },
  { timestamps: true, collection: "enquiries" }
);

module.exports = mongoose.models.Enquiry || mongoose.model("Enquiry", EnquirySchema);
