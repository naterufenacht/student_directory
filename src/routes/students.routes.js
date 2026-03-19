import express from "express";
import {
    getStudents,
    getStudentById,
    createStudent,
    updateStudent,
    patchStudent,
    deleteStudent
} from "../controllers/students.controller.js";

const router = express.Router();

import { authMiddleware } from "../middleware/auth.middleware.js";

router.get ("/", getStudents);
router.post ("/", authMiddleware, createStudent);

router.get ("/:id", getStudentById);
router.put ("/:id", authMiddleware, updateStudent);
router.patch ("/:id", authMiddleware, patchStudent);
router.delete ("/:id", authMiddleware, deleteStudent);

export default router;

//No logic here only wiring up the routes to the controller functions    