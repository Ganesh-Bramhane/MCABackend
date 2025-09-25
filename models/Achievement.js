const mongoose = require("mongoose");

const achievementSchema = new mongoose.Schema({
  studentName: { type: String, required: true },
  div: { type: String, enum: ["A", "B", "C"] },
  year: { type: Number, required: true }, // e.g., 2025
  achievement: { type: String, required: true }, // e.g., "1st Rank in University"
  photo: { type: String }, // student photo
});

module.exports = mongoose.model("Achievement", achievementSchema);
