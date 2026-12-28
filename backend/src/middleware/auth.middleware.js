const jwt = require("jsonwebtoken");
const { sendError } = require("../utils/response");

function protect(allowedRoles = ["super_admin", "editor"]) {
  return (req, res, next) => {
    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.slice(7).trim()
      : null;

    if (!token) {
      return sendError(res, "Unauthorized: Missing token", 401);
    }

    try {
      const secret = process.env.JWT_SECRET || "silpasree-wayanad-1985-jwt-secret-key";
      const decoded = jwt.verify(token, secret);
      if (allowedRoles.length && !allowedRoles.includes(decoded.role)) {
        return sendError(res, "Forbidden: Insufficient permissions", 403);
      }
      req.admin = decoded;
      return next();
    } catch {
      return sendError(res, "Unauthorized: Invalid or expired token", 401);
    }
  };
}

module.exports = { protect };
