const express = require("express");
const router = express.Router();
const Faculty = require("../models/Faculty");

// GET all faculty
router.get("/", async (req, res) => {
  try {
    const faculty = await Faculty.find();
    res.json(faculty);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST add faculty
router.post("/", async (req, res) => {
  try {
    const newFaculty = new Faculty(req.body);
    const saved = await newFaculty.save();
    res.json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;   // ✅ MUST be here
