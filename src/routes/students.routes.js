import express from "express";
import {
    getStudents,
    getStudentById,
    createStudent,
    updateStudent,
    patchStudent,
    deleteStudent
} from "../controllers/students.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

// =========================
// PUBLIC ROUTES
// =========================
router.get("/", getStudents);
router.get("/:id", getStudentById);

// =========================
// PROTECTED ROUTES
// =========================
router.use(authMiddleware);

router.post("/", createStudent);
router.put("/:id", updateStudent);
router.patch("/:id", patchStudent);
router.delete("/:id", deleteStudent);

export default router;