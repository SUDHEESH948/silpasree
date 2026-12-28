const express = require("express");
const {
  getGallery,
  uploadToGallery,
  deleteFromGallery,
} = require("../controllers/gallery.controller");
const { protect } = require("../middleware/auth.middleware");
const upload = require("../middleware/upload.middleware");

const router = express.Router();

router.get("/", getGallery);
router.post("/", protect(), upload.single("file"), uploadToGallery);
router.delete("/:id", protect(["super_admin"]), deleteFromGallery);

module.exports = router;
