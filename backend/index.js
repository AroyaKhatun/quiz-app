// backend/index.js

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/quizapp")
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

// ✅ Question Schema
const questionSchema = new mongoose.Schema({
  questionText: String,
  options: [String],
  correctOption: Number,
});

const Question = mongoose.model("Question", questionSchema);

// ✅ Sample Questions (Insert once)
const sampleQuestions = [
  { questionText: "Which is the largest planet?", options: ["Earth","Mars","Jupiter","Saturn"], correctOption: 2 },
  { questionText: "Which language runs in a web browser?", options: ["Java","C","Python","JavaScript"], correctOption: 3 },
  { questionText: "What does CSS stand for?", options: ["Central Style Sheets","Cascading Style Sheets","Cascading Simple Sheets","Cars SUVs Sailboats"], correctOption: 1 },
  { questionText: "What does HTML stand for?", options: ["Hypertext Markup Language","Hyperloop Machine Language","Hyperlink Markup Language","Helicopters Terminals Motorboats Lamborghinis"], correctOption: 0 },
  { questionText: "What year was JavaScript launched?", options: ["1996","1995","1994","None of the above"], correctOption: 1 }
];

// ✅ Sample Questions Insert (একবার run করার জন্য uncomment করা হয়েছে)
Question.insertMany(sampleQuestions)
  .then(() => console.log("✅ Sample questions inserted"))
  .catch(err => console.error(err));

// ✅ API: Get Random 5 Questions
app.get("/api/questions", async (req, res) => {
  try {
    const all = await Question.find();
    const shuffled = all.sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 5);
    res.json(selected);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
});

// ✅ Server Start
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
