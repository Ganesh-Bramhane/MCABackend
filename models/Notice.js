const mongoose = require("mongoose");

const noticeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  date: { type: Date, default: Date.now },
  link: { type: String } // optional (PDF, external link)
});

module.exports = mongoose.model("Notice", noticeSchema);
