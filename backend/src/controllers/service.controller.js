const Service = require("../models/Service");
const { sendSuccess, sendError } = require("../utils/response");

function slugify(text) {
  return String(text || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function getServices(req, res, next) {
  try {
    const { featured, all } = req.query;
    const filter = all === "true" ? {} : { published: true };
    if (featured === "true") filter.featured = true;

    const services = await Service.find(filter).sort({ displayOrder: 1, createdAt: 1 }).lean();
    return sendSuccess(res, { services });
  } catch (err) {
    return next(err);
  }
}

async function createService(req, res, next) {
  try {
    const title = String(req.body.title || "").trim();
    if (!title) return sendError(res, "Service title is required", 400);

    const baseSlug = slugify(req.body.slug || title);
    const exists = await Service.findOne({ slug: baseSlug });
    const slug = exists ? `${baseSlug}-${Date.now().toString(36)}` : baseSlug;

    const service = await Service.create({ ...req.body, title, slug });
    return sendSuccess(res, { service }, "Service created", 201);
  } catch (err) {
    return next(err);
  }
}

async function updateService(req, res, next) {
  try {
    const service = await Service.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!service) return sendError(res, "Service not found", 404);
    return sendSuccess(res, { service }, "Service updated");
  } catch (err) {
    return next(err);
  }
}

async function resequenceServices() {
  const all = await Service.find().sort({ displayOrder: 1, createdAt: 1 });
  const ops = [];
  for (let i = 0; i < all.length; i += 1) {
    const expectedOrder = i + 1;
    const expectedNumber = String(expectedOrder).padStart(2, "0");
    if (
      all[i].displayOrder !== expectedOrder ||
      all[i].number !== expectedNumber
    ) {
      ops.push(
        Service.findByIdAndUpdate(all[i]._id, {
          displayOrder: expectedOrder,
          number: expectedNumber,
        })
      );
    }
  }
  if (ops.length) await Promise.all(ops);
}

async function deleteService(req, res, next) {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);
    if (!service) return sendError(res, "Service not found", 404);
    await resequenceServices();
    return sendSuccess(res, {}, "Service deleted");
  } catch (err) {
    return next(err);
  }
}

module.exports = { getServices, createService, updateService, deleteService };
