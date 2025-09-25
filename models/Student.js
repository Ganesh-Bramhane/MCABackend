const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  roll: { type: String, required: true },
  div: { type: String, enum: ["A", "B", "C"], required: true }, // Division
  gfm: { type: String }, // GFM Faculty Name
  photo: { type: String } // photo path
});

module.exports = mongoose.model("Student", studentSchema);
