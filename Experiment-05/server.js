const express = require("express");

const app = express();
app.use(express.json());

let students = [
    { id: 1, name: "Gavish" },
    { id: 2, name: "Rahul" }
];

// GET - Read students
app.get("/students", (req, res) => {
    res.json(students);
});

// POST - Add student
app.post("/students", (req, res) => {
    const student = req.body;
    students.push(student);
    res.send("Student added successfully.");
});

// PUT - Update student
app.put("/students/:id", (req, res) => {
    const id = Number(req.params.id);
    students = students.map(student =>
        student.id === id ? req.body : student
    );
    res.send("Student updated successfully.");
});

// DELETE - Remove student
app.delete("/students/:id", (req, res) => {
    const id = Number(req.params.id);
    students = students.filter(student => student.id !== id);
    res.send("Student deleted successfully.");
});

app.listen(5000, () => {
    console.log("Server running at http://localhost:5000");
});
