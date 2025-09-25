const mongoose = require("mongoose");

const facultySchema = new mongoose.Schema({
  name: { type: String, required: true },
  subject: { type: String },
  designation: { type: String },
  phone: { type: String },
  whatsapp: { type: String },
  email: { type: String },
  photo: { type: String }
});

module.exports = mongoose.model("Faculty", facultySchema);
