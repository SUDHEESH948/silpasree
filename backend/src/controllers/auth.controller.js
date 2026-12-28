const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");
const { sendSuccess, sendError } = require("../utils/response");

async function login(req, res, next) {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");

    if (!email || !password) {
      return sendError(res, "Email and password are required", 400);
    }

    const admin = await Admin.findOne({ email });
    if (!admin || !admin.isActive) {
      return sendError(res, "Invalid email or password", 401);
    }

    const isMatch = await bcrypt.compare(password, admin.passwordHash);
    if (!isMatch) {
      return sendError(res, "Invalid email or password", 401);
    }

    const secret = process.env.JWT_SECRET || "silpasree-wayanad-1985-jwt-secret-key";
    const token = jwt.sign(
      { userId: admin._id, email: admin.email, name: admin.name, role: admin.role },
      secret,
      { expiresIn: "12h" }
    );

    return sendSuccess(
      res,
      {
        token,
        user: {
          id: admin._id,
          name: admin.name,
          email: admin.email,
          role: admin.role,
        },
      },
      "Login successful"
    );
  } catch (err) {
    return next(err);
  }
}

async function me(req, res) {
  return sendSuccess(res, { user: req.admin }, "Authenticated");
}

module.exports = { login, me };
