const Gallery = require("../models/Gallery");
const { uploadImage } = require("../config/cloudinary");
const { sendSuccess, sendError } = require("../utils/response");

async function getGallery(req, res, next) {
  try {
    const assets = await Gallery.find().sort({ createdAt: -1 }).lean();
    return sendSuccess(res, { assets });
  } catch (err) {
    return next(err);
  }
}

async function uploadToGallery(req, res, next) {
  try {
    if (!req.file) {
      return sendError(res, "Image file is required", 400);
    }

    const uploaded = await uploadImage(req.file.buffer, req.file.originalname);
    const asset = await Gallery.create({
      title: String(req.body.title || req.file.originalname).trim(),
      url: uploaded.url,
      publicId: uploaded.publicId,
      provider: uploaded.provider,
      category: String(req.body.category || "gallery").trim(),
      uploadedBy: req.admin?.userId,
    });

    return sendSuccess(res, { asset }, "Image uploaded", 201);
  } catch (err) {
    return next(err);
  }
}

async function deleteFromGallery(req, res, next) {
  try {
    const asset = await Gallery.findByIdAndDelete(req.params.id);
    if (!asset) return sendError(res, "Gallery item not found", 404);
    return sendSuccess(res, {}, "Gallery item deleted");
  } catch (err) {
    return next(err);
  }
}

module.exports = { getGallery, uploadToGallery, deleteFromGallery };
