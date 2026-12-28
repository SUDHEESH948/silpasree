const Testimonial = require("../models/Testimonial");
const { sendSuccess, sendError } = require("../utils/response");

async function getTestimonials(req, res, next) {
  try {
    const filter = req.query.all === "true" ? {} : { published: true };
    const testimonials = await Testimonial.find(filter)
      .sort({ displayOrder: 1, createdAt: -1 })
      .lean();
    return sendSuccess(res, { testimonials });
  } catch (err) {
    return next(err);
  }
}

async function createTestimonial(req, res, next) {
  try {
    const testimonial = await Testimonial.create(req.body);
    return sendSuccess(res, { testimonial }, "Testimonial created", 201);
  } catch (err) {
    return next(err);
  }
}

async function updateTestimonial(req, res, next) {
  try {
    const testimonial = await Testimonial.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!testimonial) return sendError(res, "Testimonial not found", 404);
    return sendSuccess(res, { testimonial }, "Testimonial updated");
  } catch (err) {
    return next(err);
  }
}

async function deleteTestimonial(req, res, next) {
  try {
    const testimonial = await Testimonial.findByIdAndDelete(req.params.id);
    if (!testimonial) return sendError(res, "Testimonial not found", 404);
    return sendSuccess(res, {}, "Testimonial deleted");
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getTestimonials,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
};
