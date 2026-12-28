const express = require("express");
const {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
} = require("../controllers/project.controller");
const { protect } = require("../middleware/auth.middleware");

const router = express.Router();

router.get("/", getProjects);
router.post("/", protect(), createProject);
router.put("/:id", protect(), updateProject);
router.delete("/:id", protect(["super_admin"]), deleteProject);

module.exports = router;
