const mongoose = require("mongoose");

const timetableSchema = new mongoose.Schema({
  type: { type: String, enum: ["lecture", "lab", "unit-test"], required: true },
  div: { type: String, enum: ["A", "B", "C"], required: true }, // division
  subject: { type: String, required: true },
  faculty: { type: String },
  day: { type: String, enum: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] },
  time: { type: String }, // e.g., "10:00 - 11:00"
});

module.exports = mongoose.model("Timetable", timetableSchema);
