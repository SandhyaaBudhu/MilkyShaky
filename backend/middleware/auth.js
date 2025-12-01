// Handles JWT authentication and role-based authorization
const jwt = require("jsonwebtoken");
const User = require("../models/User");

/**
 * Middleware to protect routes - verifies JWT and attaches user to req.
 */
exports.protect = async (req, res, next) => {
  let token;

  // Check for Bearer token in Authorization header
  if (req.headers.authorization?.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return res.status(401).json({ message: "Not authorized - token missing" });
  }

  try {
    // Verify JWT
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach the user to the request
    req.user = await User.findById(decoded.id);
    if (!req.user) {
      return res.status(401).json({ message: "User not found" });
    }

    next();
  } catch (err) {
    return res.status(401).json({ message: "Token invalid or expired" });
  }
};

/**
 * Middleware to authorize based on user roles
 * @param  {...string} roles - list of allowed roles (e.g., 'Admin', 'Manager')
 */
exports.authorize = (...roles) => {
  return (req, res, next) => {
    // Check if the logged-in user's role is allowed
    if (!roles.includes(req.user.userRole)) {
      return res.status(403).json({ message: `Role '${req.user.userRole}' not allowed` });
    }
    next();
  };
};
