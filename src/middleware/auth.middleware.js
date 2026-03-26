import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // =========================
  // CHECK HEADER FORMAT
  // =========================
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      status: "error",
      message: "Authorization token missing or malformed",
    });
  }

  const token = authHeader.split(" ")[1];

  // =========================
  // VERIFY TOKEN
  // =========================
  try {
    if (!process.env.JWT_SECRET) {
      console.error("JWT_SECRET is not defined");
      return res.status(500).json({
        status: "error",
        message: "Server configuration error",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user to request
    req.user = decoded;

    // =========================
    // ROLE-BASED AUTHORIZATION
    // =========================
    if (req.user.role && req.user.role !== "admin") {
      return res.status(403).json({
        status: "error",
        message: "Forbidden: insufficient permissions",
      });
    }

    next();

  } catch (err) {
    // =========================
    // ERROR HANDLING
    // =========================
    if (err.name === "TokenExpiredError") {
      return res.status(401).json({
        status: "error",
        message: "Token expired",
      });
    }

    if (err.name === "JsonWebTokenError") {
      return res.status(401).json({
        status: "error",
        message: "Invalid token",
      });
    }

    return res.status(401).json({
      status: "error",
      message: "Authentication failed",
    });
  }
};