const express = require("express");
const router = express.Router();
const Timetable = require("../models/Timetable");

// GET all timetable entries
router.get("/", async (req, res) => {
  try {
    const timetable = await Timetable.find();
    res.json(timetable);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET timetable by division
router.get("/division/:div", async (req, res) => {
  try {
    const timetable = await Timetable.find({ div: req.params.div.toUpperCase() });
    res.json(timetable);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET timetable by type (lecture/lab/unit-test)
router.get("/type/:type", async (req, res) => {
  try {
    const timetable = await Timetable.find({ type: req.params.type });
    res.json(timetable);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST add timetable entry
router.post("/", async (req, res) => {
  try {
    const newEntry = new Timetable(req.body);
    const saved = await newEntry.save();
    res.json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
