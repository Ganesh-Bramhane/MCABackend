const express = require("express");
const router = express.Router();
const Student = require("../models/Student");

// GET all students
router.get("/", async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET students by division
router.get("/division/:div", async (req, res) => {
  try {
    const students = await Student.find({ div: req.params.div.toUpperCase() });
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST add new student
router.post("/", async (req, res) => {
  try {
    const newStudent = new Student(req.body);
    const saved = await newStudent.save();
    res.json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
