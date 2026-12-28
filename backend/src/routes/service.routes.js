const express = require("express");
const {
  getServices,
  createService,
  updateService,
  deleteService,
} = require("../controllers/service.controller");
const { protect } = require("../middleware/auth.middleware");

const router = express.Router();

router.get("/", getServices);
router.post("/", protect(), createService);
router.put("/:id", protect(), updateService);
router.delete("/:id", protect(["super_admin"]), deleteService);

module.exports = router;
