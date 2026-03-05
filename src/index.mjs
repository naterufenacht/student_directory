import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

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
    res.json(mockStudents);
}); 

//POST

//PUT

//PATCH

//DELETE

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});