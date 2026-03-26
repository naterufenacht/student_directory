import express from "express";
import jwt from "jsonwebtoken";

const router = express.Router();

// Mock user (replace later if needed)
const user = {
  username: "admin",
  role: "admin",
};

// =========================
// LOGIN
// =========================
router.post("/login", (req, res) => {
  const { username } = req.body;

  // Basic validation
  if (!username) {
    return res.status(400).json({
      status: "error",
      message: "Username is required",
    });
  }

  // Simple mock check (expand later if needed)
  if (username !== user.username) {
    return res.status(401).json({
      status: "error",
      message: "Invalid credentials",
    });
  }

  // Check secret exists
  if (!process.env.JWT_SECRET) {
    console.error("JWT_SECRET is not defined");
    return res.status(500).json({
      status: "error",
      message: "Server configuration error",
    });
  }

  // Create token with ROLE
  const token = jwt.sign(
    {
      username: user.username,
      role: user.role,
    },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.json({
    status: "success",
    message: "Login successful",
    token,
  });
});

export default router;