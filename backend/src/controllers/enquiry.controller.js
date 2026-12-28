const Enquiry = require("../models/Enquiry");
const { sendEnquiryEmail } = require("../services/email.service");
const { sendSuccess, sendError } = require("../utils/response");

async function createEnquiry(req, res, next) {
  try {
    const fullName = String(req.body.fullName || req.body.name || "").trim();
    const phone = String(req.body.phone || "").trim();
    if (!fullName || !phone) {
      return sendError(res, "Full name and phone number are required", 400);
    }

    const referenceId = `SILP-${Date.now().toString(36).toUpperCase()}`;
    const enquiry = await Enquiry.create({
      referenceId,
      fullName,
      phone,
      email: String(req.body.email || "").trim(),
      projectLocation: String(req.body.projectLocation || req.body.location || "").trim(),
      constructionType: String(req.body.constructionType || "").trim(),
      budget: String(req.body.budget || "").trim(),
      plotAvailability: String(req.body.plotAvailability || "").trim(),
      message: String(req.body.message || req.body.description || "").trim(),
      sourcePage: String(req.body.sourcePage || "contact").trim(),
      status: "New",
    });

    await sendEnquiryEmail(enquiry).catch(() => {});
    return sendSuccess(res, { enquiry, referenceId }, "Enquiry submitted", 201);
  } catch (err) {
    return next(err);
  }
}

async function getEnquiries(req, res, next) {
  try {
    const { status, search } = req.query;
    const filter = {};
    if (status && status !== "All") filter.status = status;
    if (search) {
      const regex = new RegExp(String(search).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
      filter.$or = [
        { referenceId: regex },
        { fullName: regex },
        { phone: regex },
        { projectLocation: regex },
      ];
    }

    const enquiries = await Enquiry.find(filter).sort({ createdAt: -1 }).lean();
    return sendSuccess(res, { enquiries });
  } catch (err) {
    return next(err);
  }
}

async function updateEnquiry(req, res, next) {
  try {
    const enquiry = await Enquiry.findByIdAndUpdate(
      req.params.id,
      {
        ...(req.body.status ? { status: req.body.status } : {}),
        ...(req.body.internalNotes !== undefined
          ? { internalNotes: String(req.body.internalNotes) }
          : {}),
      },
      { new: true, runValidators: true }
    );
    if (!enquiry) return sendError(res, "Enquiry not found", 404);
    return sendSuccess(res, { enquiry }, "Enquiry updated");
  } catch (err) {
    return next(err);
  }
}

async function deleteEnquiry(req, res, next) {
  try {
    const enquiry = await Enquiry.findByIdAndDelete(req.params.id);
    if (!enquiry) return sendError(res, "Enquiry not found", 404);
    return sendSuccess(res, {}, "Enquiry deleted");
  } catch (err) {
    return next(err);
  }
}

module.exports = { createEnquiry, getEnquiries, updateEnquiry, deleteEnquiry };
