const express = require("express");
const router = express.Router();
const Notice = require("../models/Notice");

// GET all notices (latest first)
router.get("/", async (req, res) => {
  try {
    const notices = await Notice.find().sort({ date: -1 });
    res.json(notices);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST new notice
router.post("/", async (req, res) => {
  try {
    const newNotice = new Notice(req.body);
    const saved = await newNotice.save();
    res.json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
