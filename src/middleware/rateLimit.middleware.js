import rateLimit from "express-rate-limit";

export const apiLimiter = rateLimit({
    windowMs: 60 * 1000 * 60, // 1 hour
    max: 100, 
    message: {
        status: "error",
        message: "Too many requests"
    }
});