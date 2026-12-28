const mongoose = require("mongoose");

const AdminSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    passwordHash: { type: String, required: true },
    role: {
      type: String,
      enum: ["super_admin", "editor"],
      default: "super_admin",
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true, collection: "adminusers" }
);

module.exports = mongoose.models.Admin || mongoose.model("Admin", AdminSchema);
