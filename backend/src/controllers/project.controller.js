const Project = require("../models/Project");
const { sendSuccess, sendError } = require("../utils/response");

function slugify(text) {
  return String(text || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function getProjects(req, res, next) {
  try {
    const { category, search, featured, all } = req.query;
    const filter = all === "true" ? {} : { published: true };

    if (featured === "true") filter.featured = true;
    if (category && category !== "All Projects") filter.category = category;
    if (search) {
      const regex = new RegExp(String(search).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
      filter.$or = [
        { title: regex },
        { location: regex },
        { architecturalStyle: regex },
        { description: regex },
      ];
    }

    const projects = await Project.find(filter).sort({ displayOrder: 1, createdAt: -1 }).lean();
    return sendSuccess(res, { projects });
  } catch (err) {
    return next(err);
  }
}

async function createProject(req, res, next) {
  try {
    const title = String(req.body.title || "").trim();
    if (!title) return sendError(res, "Project title is required", 400);

    const baseSlug = slugify(req.body.slug || title);
    const exists = await Project.findOne({ slug: baseSlug });
    const slug = exists ? `${baseSlug}-${Date.now().toString(36)}` : baseSlug;

    const project = await Project.create({ ...req.body, title, slug });
    return sendSuccess(res, { project }, "Project created", 201);
  } catch (err) {
    return next(err);
  }
}

async function updateProject(req, res, next) {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!project) return sendError(res, "Project not found", 404);
    return sendSuccess(res, { project }, "Project updated");
  } catch (err) {
    return next(err);
  }
}

async function deleteProject(req, res, next) {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return sendError(res, "Project not found", 404);
    return sendSuccess(res, {}, "Project deleted");
  } catch (err) {
    return next(err);
  }
}

module.exports = { getProjects, createProject, updateProject, deleteProject };
