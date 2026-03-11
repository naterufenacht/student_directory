import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json()); //middleware for POST/PUT/PATCH

const mockStudents = [
    {id:1, username:"jburns", course:"information technology", module:"A001"},
    {id:2, username:"rsmith", course:"political science", module:"C001"},
    {id:3, username:"fbrown", course:"business administration", module:"D001"},
    {id:4, username:"sjane", course:"information technology", module:"A001"},
    {id:5, username:"mtiller", course:"education", module:"F003"},
    {id:6, username:"afoxy", course:"mechatronics", module:"E002"},
    {id:7, username:"pmcdonald", course:"architecture", module:"B101"},
    {id:8, username:"sfraser", course:"art", module:"A611"}]

//GET

app.get('/api/students', (req, res) => {

    const { name, course, module } = req.query;

    let filteredStudents = mockStudents;

    if (name) {
        filteredStudents = filteredStudents.filter(student =>
            student.username.toLowerCase().includes(username.toLowerCase())
        );
    }

    if (course) {
        filteredStudents = filteredStudents.filter(student =>
            student.course.toLowerCase().includes(course.toLowerCase())
        );
    }

    if (module) {
        filteredStudents = filteredStudents.filter(student =>
            student.module.toLowerCase().includes(module.toLowerCase())
        );
    }

    res.json(filteredStudents);
});


app.get('/api/students/:id', (req, res) => {

    const paramId = Number(req.params.id);

    if (isNaN(paramId)) {
        return res.status(400).json({ message: "Invalid student ID" });
    }

    const student = mockStudents.find(s => s.id === paramId);

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    res.json(student);

});

//POST

app.post('/api/students', (req, res) => {

    if (!req.body) {
        return res.status(400).json({ message: "Request body required" });
    }

    const { username, course, module } = req.body;

    if (!username || !course || !module) {
        return res.status(400).json({ message: "username, course and module are required" });
    }

    const newStudent = {
        id: mockStudents.length + 1,
        username,
        course,
        module
    };

    mockStudents.push(newStudent);

    res.status(201).json(newStudent);

});

//PUT

app.put('/api/students/:id', (req, res) => {

    const id = Number(req.params.id);

    const index = mockStudents.findIndex(student => student.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Student not found" });
    }

    const { username, course, module } = req.body;

    if (!username || !course || !module) {
    return res.status(400).json({ message: "username, course and module are required" });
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

//PATCH

app.patch('/api/students/:id', (req, res) => {

    const id = Number(req.params.id);

    const student = mockStudents.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    const { username, course, module } = req.body;

    if (username !== undefined) student.username = username;
    if (course !== undefined) student.course = course;
    if (module !== undefined) student.module = module;

    res.json(student);

});

//DELETE

app.delete('/api/students/:id', (req, res) => {

    const id = Number(req.params.id);

    const index = mockStudents.findIndex(student => student.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Student not found" });
    }

    const deletedStudent = mockStudents.splice(index, 1);

    res.json(deletedStudent[0]);

});

//global error handler

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

//start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});