import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json()); // middleware for POST/PUT/PATCH


const mockStudents = [
  { id: 1, username: "jburns", course: "information technology", module: "A001" },
  { id: 2, username: "rsmith", course: "political science", module: "C001" },
  { id: 3, username: "fbrown", course: "business administration", module: "D001" },
  { id: 4, username: "sjane", course: "information technology", module: "A001" },
  { id: 5, username: "mtiller", course: "education", module: "F003" },
  { id: 6, username: "afoxy", course: "mechatronics", module: "E002" },
  { id: 7, username: "pmcdonald", course: "architecture", module: "B101" },
  { id: 8, username: "sfraser", course: "art", module: "A611" }
];

// GET ALL STUDENTS

app.get("/api/students", (req, res) => {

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


  // Validate sort field

  const validSortFields = ["username", "course", "module"];

  if (sort && !validSortFields.includes(sort)) {
    return res.status(400).json({
      message: "Sort must be username, course or module"
    });
  }


  // Sorting logic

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

  res.json(filteredStudents);

});

// GET STUDENT BY ID

app.get("/api/students/:id", (req, res) => {

  const paramId = Number(req.params.id);

  if (isNaN(paramId)) {
    return res.status(400).json({ message: "Invalid student ID" });
  }

  const student = mockStudents.find((s) => s.id === paramId);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  res.json(student);

});

// POST

app.post("/api/students", (req, res) => {

  const { username, course, module } = req.body;

  if (!username || !course || !module) {
    return res.status(400).json({
      message: "username, course and module are required"
    });
  }

  if (typeof username !== "string") {
    return res.status(400).json({
      message: "Username must be a string"
    });
  }

  const modulePattern = /^[A-Z][0-9]{3}$/;

  if (!modulePattern.test(module)) {
    return res.status(400).json({
      message: "Module must follow format like A001"
    });
  }

  const newId = Math.max(...mockStudents.map((s) => s.id)) + 1;

  const newStudent = {
    id: newId,
    username,
    course,
    module
  };

  mockStudents.push(newStudent);

  res.status(201).json(newStudent);

});

// PUT

app.put("/api/students/:id", (req, res) => {

  const id = Number(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({ message: "Invalid student ID" });
  }

  const { username, course, module } = req.body;

  if (
    typeof username !== "string" ||
    typeof course !== "string" ||
    typeof module !== "string"
  ) {
    return res.status(400).json({
      message: "username, course and module must be strings"
    });
  }

  const index = mockStudents.findIndex(
    (student) => student.id === id
  );

  if (index === -1) {
    return res.status(404).json({ message: "Student not found" });
  }

  const updatedStudent = {
    id,
    username,
    course,
    module
  };

  mockStudents[index] = updatedStudent;

  res.json(updatedStudent);

});

// PATCH

app.patch("/api/students/:id", (req, res) => {

  const id = Number(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({ message: "Invalid student ID" });
  }

  const student = mockStudents.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  const { username, course, module } = req.body;

  if (username !== undefined && typeof username !== "string") {
    return res.status(400).json({
      message: "Username must be a string"
    });
  }

  if (username !== undefined) student.username = username;
  if (course !== undefined) student.course = course;
  if (module !== undefined) student.module = module;

  res.json(student);

});


// =====================
// DELETE
// =====================

app.delete("/api/students/:id", (req, res) => {

  const id = Number(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({ message: "Invalid student ID" });
  }

  const index = mockStudents.findIndex(
    (student) => student.id === id
  );

  if (index === -1) {
    return res.status(404).json({ message: "Student not found" });
  }

  const deletedStudent = mockStudents.splice(index, 1);

  res.json(deletedStudent[0]);

});

// HEALTH CHECK

app.get("/", (req, res) => {
  res.json({ status: "API running" });
});

// GLOBAL 404 HANDLER

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// START SERVER

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});