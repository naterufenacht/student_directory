import path from "path";
import { fileURLToPath } from "url";
import express from "express";
import studentRoutes from "./routes/students.routes.js";
import { apiLimiter } from "./middleware/rateLimit.middleware.js";
import authRoutes from "./routes/auth.routes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// =========================
// MIDDLEWARE
// =========================
app.use(express.json());
app.use("/api", apiLimiter);

// =========================
// STATIC FRONTEND
// =========================
app.use(express.static(path.join(__dirname, "../frontend")));

// =========================
// ROUTES
// =========================
app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);

// =========================
// ROOT (serve frontend)
// =========================
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

// =========================
// HEALTH CHECK (move this)
// =========================
app.get("/api/health", (req, res) => {
  res.json({
    status: "success",
    message: "API is running",
  });
});

// =========================
// 404 HANDLER
// =========================
app.use((req, res) => {
  res.status(404).json({
    status: "error",
    message: "The requested endpoint does not exist",
  });
});

export default app;