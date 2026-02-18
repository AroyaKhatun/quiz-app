const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
  questionText: { type: String, required: true },
  options: { type: [String], required: true }, // 4 options
  correctOption: { type: Number, required: true } // 0-3
});

module.exports = mongoose.model("Question", questionSchema);
