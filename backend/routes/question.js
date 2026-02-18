const express = require("express");
const router = express.Router();
const Question = require("../models/Question");

// GET 5 random questions
router.get("/", async (req, res) => {
  try {
    const questions = await Question.aggregate([{ $sample: { size: 5 } }]);
    res.json(questions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
