import express from "express";
import studentRoutes from "./routes/students.routes.js";
import { apiLimiter } from "./middleware/rateLimit.middleware.js";
import authRoutes from "./routes/auth.routes.js";

const app = express();

app.use(express.json()); // middleware for POST/PUT/PATCH
app.use("/api", apiLimiter); // apply rate limiting to all API routes
app.use("/api/auth", authRoutes); // auth routes

//routes
app.use("/api/students", studentRoutes);

//health check
app.get("/", (req, res) => {
    res.json({
        status: "success",
        message: "API is running"
    });
});

//404 handler
app.use((req, res) => {
    res.status(404).json({
        status: "error",
        message: "The requested endpoint does not exist"
    });
});

export default app;