// src/Questions.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Questions.css";

function Questions() {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({}); // { questionIndex: selectedOptionIndex }
  const [score, setScore] = useState(null);
  const [timeLeft, setTimeLeft] = useState(60); // 60 seconds timer
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // API call
    axios.get("http://localhost:5000/api/questions")
      .then(res => setQuestions(res.data))
      .catch(err => console.error(err));
  }, []);

  // Timer countdown
  useEffect(() => {
    if (questions.length === 0 || submitted) return;

    if (timeLeft <= 0) {
      handleSubmit();
      return;
    }

    const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, questions, submitted]);

  const handleOptionSelect = (qIndex, optionIndex) => {
    if (!submitted) {
      setAnswers({ ...answers, [qIndex]: optionIndex });
    }
  };

  const handleSubmit = () => {
    let calculatedScore = 0;
    questions.forEach((q, index) => {
      if (answers[index] === q.correctOption) {
        calculatedScore += 1;
      }
    });
    setScore(calculatedScore);
    setSubmitted(true);
  };

  const handleRestart = () => {
    setAnswers({});
    setScore(null);
    setTimeLeft(60);
    setSubmitted(false);
  };

  return (
    <div className="quiz-container">
      <h1>Online Quiz</h1>
      <div className="timer">Time Left: {timeLeft}s</div>

      {questions.map((q, index) => (
        <div key={index} className="question-card">
          <h3>{index + 1}. {q.questionText}</h3>
          <ul className="options-list">
            {q.options.map((opt, i) => {
              let className = "";
              if (submitted) {
                if (i === q.correctOption) className = "correct";
                else if (answers[index] === i && i !== q.correctOption) className = "incorrect";
              }
              return (
                <li key={i} className={className}>
                  <label>
                    <input
                      type="radio"
                      name={`question-${index}`}
                      checked={answers[index] === i}
                      onChange={() => handleOptionSelect(index, i)}
                      disabled={submitted}
                    />
                    {opt}
                  </label>
                </li>
              );
            })}
          </ul>
        </div>
      ))}

      {!submitted && (
        <button onClick={handleSubmit} className="submit-btn">Submit</button>
      )}

      {submitted && (
        <div>
          <div className="score-display">
            Your Score: {score} / {questions.length}
          </div>
          <button onClick={handleRestart} className="submit-btn" style={{ marginTop: "10px" }}>
            Restart Quiz
          </button>
        </div>
      )}
    </div>
  );
}

export default Questions;
