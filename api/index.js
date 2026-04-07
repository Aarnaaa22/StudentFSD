const express = require("express");
const cors = require("cors");
const path = require("path");
const { v4: uuidv4 } = require("uuid");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

// In-memory store (replace with DB for production)
let students = [
  { id: uuidv4(), name: "Aanya Sharma", branch: "Computer Science", year: 2 },
  { id: uuidv4(), name: "Rohan Mehta", branch: "Electrical Engineering", year: 3 },
  { id: uuidv4(), name: "Priya Iyer", branch: "Mechanical Engineering", year: 1 },
  { id: uuidv4(), name: "Dev Patel", branch: "Civil Engineering", year: 4 },
];

// GET /students
app.get("/students", (req, res) => {
  res.json({ success: true, count: students.length, data: students });
});

// GET /students/:id
app.get("/students/:id", (req, res) => {
  const student = students.find((s) => s.id === req.params.id);
  if (!student) return res.status(404).json({ success: false, message: "Student not found" });
  res.json({ success: true, data: student });
});

// POST /students
app.post("/students", (req, res) => {
  const { name, branch, year } = req.body;
  if (!name || !branch || !year)
    return res.status(400).json({ success: false, message: "name, branch, and year are required" });

  const student = { id: uuidv4(), name, branch, year: Number(year) };
  students.push(student);
  res.status(201).json({ success: true, data: student });
});

// PATCH /students/:id
app.patch("/students/:id", (req, res) => {
  const idx = students.findIndex((s) => s.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, message: "Student not found" });

  const { name, branch, year } = req.body;
  if (name) students[idx].name = name;
  if (branch) students[idx].branch = branch;
  if (year) students[idx].year = Number(year);

  res.json({ success: true, data: students[idx] });
});

// DELETE /students/:id
app.delete("/students/:id", (req, res) => {
  const idx = students.findIndex((s) => s.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, message: "Student not found" });

  const removed = students.splice(idx, 1)[0];
  res.json({ success: true, data: removed });
});

// Serve UI for all non-API routes
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

module.exports = app;