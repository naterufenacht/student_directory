import mockStudents from "../data/students.js";

//GET ALL
export const getStudents = (req, res) => {
    const { username, course, module, sort } = req.query;

  const filteredStudents = mockStudents.filter((student) => {

    if (
      username &&
      !student.username.toLowerCase().includes(username.toLowerCase())
    ) return false;

    if (
      course &&
      !student.course.toLowerCase().includes(course.toLowerCase())
    ) return false;

    if (
      module &&
      !student.module.toLowerCase().includes(module.toLowerCase())
    ) return false;

    return true;

  });


  const validSortFields = ["username", "course", "module"];

  if (sort && !validSortFields.includes(sort)) {
    return res.status(400).json({
      status: "error",
      message: "You can only sort by username, course, or module"
    });
  }


  if (sort === "username") {
    filteredStudents.sort((a, b) =>
      a.username.localeCompare(b.username)
    );
  }

  if (sort === "course") {
    filteredStudents.sort((a, b) =>
      a.course.localeCompare(b.course)
    );
  }

  if (sort === "module") {
    filteredStudents.sort((a, b) =>
      a.module.localeCompare(b.module)
    );
  }

  res.json({
    status: "success",
    message: "Students retrieved successfully",
    data: filteredStudents
  });
};

//GET BY ID
export const getStudentById = (req, res) => {
    const paramId = Number(req.params.id);

  if (isNaN(paramId)) {
    return res.status(400).json({
      status: "error",
      message: "Student ID must be a number"
    });
  }

  const student = mockStudents.find((s) => s.id === paramId);

  if (!student) {
    return res.status(404).json({
      status: "error",
      message: `No student found with ID ${paramId}`
    });
  }

  res.json({
    status: "success",
    message: "Student found",
    data: student
  });
};

//POST
export const createStudent = (req, res) => {
  const { username, course, module } = req.body;

  if (!username || !course || !module) {
    return res.status(400).json({
      status: "error",
      message: "Please provide username, course, and module"
    });
  }

  const newId = Math.max(...mockStudents.map(s => s.id)) + 1;

  const newStudent = {
    id: newId,
    username,
    course,
    module
  };

  mockStudents.push(newStudent);

  res.status(201).json({
    status: "success",
    message: "Student created successfully",
    data: newStudent
  });
};

//PUT
export const updateStudent = (req, res) => {
  const id = Number(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({
      status: "error",
      message: "Student ID must be a number"
    });
  }

  const index = mockStudents.findIndex(s => s.id === id);

  if (index === -1) {
    return res.status(404).json({
      status: "error",
      message: `No student found with ID ${id}`
    });
  }

  const { username, course, module } = req.body;

  const updatedStudent = { id, username, course, module };

  mockStudents[index] = updatedStudent;

  res.json({
    status: "success",
    message: "Student updated successfully",
    data: updatedStudent
  });
};

//PATCH
export const patchStudent = (req, res) => {
    const id = Number(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({
      status: "error",
      message: "Student ID must be a number"
    });
  }

  const student = mockStudents.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({
      status: "error",
      message: `No student found with ID ${id}`
    });
  }

  const { username, course, module } = req.body;

  if (username !== undefined && typeof username !== "string") {
    return res.status(400).json({
      status: "error",
      message: "Username must be text"
    });
  }

  if (username !== undefined) student.username = username;
  if (course !== undefined) student.course = course;
  if (module !== undefined) student.module = module;

  res.json({
    status: "success",
    message: "Student updated successfully",
    data: student
  });
};

//DELETE
export const deleteStudent = (req, res) => {
    const id = Number(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({
      status: "error",
      message: "Student ID must be a number"
    });
  }

  const index = mockStudents.findIndex(
    (student) => student.id === id
  );

  if (index === -1) {
    return res.status(404).json({
      status: "error",
      message: `No student found with ID ${id}`
    });
  }

  const deletedStudent = mockStudents.splice(index, 1);

  res.json({
    status: "success",
    message: "Student deleted successfully",
    data: deletedStudent[0]
  });
};

// middleware/validateStudent.js
export const validateStudent = (req, res, next) => {
  const { username, course, module } = req.body;

  if (!username || !course || !module) {
    return res.status(400).json({
      status: "error",
      message: "Missing required fields"
    });
  }

  next();
};