import Student from "../models/student.js";

// =========================
// GET ALL (with filtering + sorting)
// =========================
export const getStudents = async (req, res) => {
  try {
    const { username, course, module, sort } = req.query;

    let query = {};

    // Filtering (case-insensitive)
    if (username) {
      query.username = { $regex: username, $options: "i" };
    }

    if (course) {
      query.course = { $regex: course, $options: "i" };
    }

    if (module) {
      query.module = { $regex: module, $options: "i" };
    }

    // Sorting
    const validSortFields = ["username", "course", "module"];
    let sortOption = {};

    if (sort) {
      if (!validSortFields.includes(sort)) {
        return res.status(400).json({
          status: "error",
          message: "You can only sort by username, course, or module",
        });
      }
      sortOption[sort] = 1; // ascending
    }

    const students = await Student.find(query).sort(sortOption);

    res.json({
      status: "success",
      message: "Students retrieved successfully",
      results: students.length,
      data: students,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

// =========================
// GET BY ID
// =========================
export const getStudentById = async (req, res) => {
  try {
    const { id } = req.params;

    const student = await Student.findById(id);

    if (!student) {
      return res.status(404).json({
        status: "error",
        message: "Student not found",
      });
    }

    res.json({
      status: "success",
      message: "Student found",
      data: student,
    });
  } catch (error) {
    res.status(400).json({
      status: "error",
      message: "Invalid ID format",
    });
  }
};

// =========================
// CREATE
// =========================
export const createStudent = async (req, res) => {
  try {
    const { username, course, module } = req.body;

    if (!username || !course || !module) {
      return res.status(400).json({
        status: "error",
        message: "Please provide username, course, and module",
      });
    }

    const newStudent = await Student.create({
      username,
      course,
      module,
    });

    res.status(201).json({
      status: "success",
      message: "Student created successfully",
      data: newStudent,
    });
  } catch (error) {
    res.status(400).json({
      status: "error",
      message: error.message,
    });
  }
};

// =========================
// UPDATE (PUT - FULL REPLACE)
// =========================
export const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;

    const { username, course, module } = req.body;

    if (!username || !course || !module) {
      return res.status(400).json({
        status: "error",
        message: "PUT requires all fields",
      });
    }

    const updatedStudent = await Student.findByIdAndUpdate(
      id,
      { username, course, module },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedStudent) {
      return res.status(404).json({
        status: "error",
        message: "Student not found",
      });
    }

    res.json({
      status: "success",
      message: "Student fully updated",
      data: updatedStudent,
    });
  } catch (error) {
    res.status(400).json({
      status: "error",
      message: "Invalid ID",
    });
  }
};

// =========================
// PATCH (PARTIAL UPDATE)
// =========================
export const patchStudent = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedStudent = await Student.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedStudent) {
      return res.status(404).json({
        status: "error",
        message: "Student not found",
      });
    }

    res.json({
      status: "success",
      message: "Student partially updated",
      data: updatedStudent,
    });
  } catch (error) {
    res.status(400).json({
      status: "error",
      message: "Invalid ID",
    });
  }
};

// =========================
// DELETE
// =========================
export const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedStudent = await Student.findByIdAndDelete(id);

    if (!deletedStudent) {
      return res.status(404).json({
        status: "error",
        message: "Student not found",
      });
    }

    res.json({
      status: "success",
      message: "Student deleted successfully",
      data: deletedStudent,
    });
  } catch (error) {
    res.status(400).json({
      status: "error",
      message: "Invalid ID",
    });
  }
};