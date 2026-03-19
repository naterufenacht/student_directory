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

router.get ("/", getStudents);
router.get ("/:id", getStudentById);
router.post ("/", createStudent);
router.put ("/:id", updateStudent);
router.patch ("/:id", patchStudent);
router.delete ("/:id", deleteStudent);

export default router;

//No logic here only wiring up the routes to the controller functions    