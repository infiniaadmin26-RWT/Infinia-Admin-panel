const jwt = require("jsonwebtoken");

// Verifies "Authorization: Bearer <token>" (token from POST /login/verify).
const requireAuth = (req, res, next) => {
  try {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;
    if (!token) return res.status(401).json({ msg: "Authentication required" });
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (err) {
    return res.status(401).json({ msg: "Invalid or expired token" });
  }
};

// GET stays public (website reads); POST/PATCH/PUT/DELETE need admin token.
const protectWrites = (req, res, next) => {
  if (req.method === "GET" || req.method === "OPTIONS") return next();
  return requireAuth(req, res, next);
};

module.exports = { requireAuth, protectWrites };
