const express = require("express");
const {
  createEnquiry,
  getEnquiries,
  updateEnquiry,
  deleteEnquiry,
} = require("../controllers/enquiry.controller");
const { protect } = require("../middleware/auth.middleware");

const router = express.Router();

router.post("/", createEnquiry);
router.get("/", protect(), getEnquiries);
router.put("/:id", protect(), updateEnquiry);
router.delete("/:id", protect(["super_admin"]), deleteEnquiry);

module.exports = router;
