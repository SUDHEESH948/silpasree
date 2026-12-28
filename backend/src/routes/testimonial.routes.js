const express = require("express");
const {
  getTestimonials,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
} = require("../controllers/testimonial.controller");
const { protect } = require("../middleware/auth.middleware");

const router = express.Router();

router.get("/", getTestimonials);
router.post("/", protect(), createTestimonial);
router.put("/:id", protect(), updateTestimonial);
router.delete("/:id", protect(["super_admin"]), deleteTestimonial);

module.exports = router;
