const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

let students = [];

// HTML form
app.get('/', (req, res) => {
  res.send(`
    <h2>Add Student</h2>
    <form method="POST" action="/students">
      <input type="text" name="name" placeholder="Enter name" />
      <button type="submit">Add</button>
    </form>
  `);
});

// POST - Add student
app.post('/students', (req, res) => {
  const newStudent = {
    id: students.length + 1,
    name: req.body.name
  };

  students.push(newStudent);
  res.send("Student Added Successfully!");
});

// GET - View students
app.get('/students', (req, res) => {
  res.json(students);
});

// PUT - Update student
app.put('/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find(s => s.id === id);

  if (!student) return res.status(404).send("Student not found");

  student.name = req.body.name;
  res.send("Student updated successfully!");
});

// DELETE - Remove student
app.delete('/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = students.findIndex(s => s.id === id);

  if (index === -1) return res.status(404).send("Student not found");

  students.splice(index, 1);
  res.send("Student deleted successfully!");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
