import rateLimit from "express-rate-limit";

export const apiLimiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    max: 3, // limit each IP to 100 requests per windowMs
    message: {
        status: "error",
        message: "Too many requests"
    }
});