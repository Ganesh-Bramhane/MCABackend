const express = require("express");
const router = express.Router();
const Achievement = require("../models/Achievement");

// GET all achievements (latest first)
router.get("/", async (req, res) => {
  try {
    const achievements = await Achievement.find().sort({ year: -1 });
    res.json(achievements);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST new achievement
router.post("/", async (req, res) => {
  try {
    const newAch = new Achievement(req.body);
    const saved = await newAch.save();
    res.json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
