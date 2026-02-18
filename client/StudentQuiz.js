import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function StudentQuiz() {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]);
  const [selectedOption, setSelectedOption] = useState("");
  const [timeLeft, setTimeLeft] = useState(10);

  // Fetch questions
  useEffect(() => {
    axios.get("http://localhost:5000/api/questions")
      .then(res => setQuestions(res.data))
      .catch(err => console.error(err));
  }, []);

  // Timer
  useEffect(() => {
    if (showScore || questions.length === 0) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev === 1) {
          handleSubmit("Time Out");
          return 10;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [currentIndex, showScore, questions]);

  const handleSubmit = (forcedAnswer = null) => {
    const finalAnswer = forcedAnswer || selectedOption || "Not Answered";
    const correctAnswer = questions[currentIndex].correctOption;

    setUserAnswers(prev => [...prev, finalAnswer]);

    if (finalAnswer === correctAnswer) {
      setScore(prev => prev + 1);
    }

    moveNext();
  };

  const handleSkip = () => {
    setUserAnswers(prev => [...prev, "Skipped"]);
    moveNext();
  };

  const moveNext = () => {
    setSelectedOption("");
    setTimeLeft(10);
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setShowScore(true);
    }
  };

  const restartQuiz = () => window.location.reload();

  if (questions.length === 0) return <h2 style={{ textAlign: "center" }}>Loading...</h2>;

  return (
    <div className="quiz-container">
      <h1 className="app-title">📝 Practice Quiz App</h1>

      {showScore ? (
        <div>
          <p className="score-text">Your Score: {score} / {questions.length}</p>

          {questions.map((q, index) => (
            <div key={q._id} className="result-question">
              <p className="question-text">{index + 1}. {q.questionText}</p>

              <p className={userAnswers[index] === q.correctOption ? "correct" : "wrong"}>
                Your Answer: {userAnswers[index]}
              </p>

              {userAnswers[index] !== q.correctOption && (
                <p className="correct">Correct Answer: {q.correctOption}</p>
              )}
            </div>
          ))}

          <button className="restart-btn" onClick={restartQuiz}>Restart Quiz</button>
        </div>
      ) : (
        <div>
          <p className="timer">⏱ Time Left: {timeLeft} sec</p>

          <p className="question-text">{currentIndex + 1}. {questions[currentIndex].questionText}</p>

          <ul className="options-list">
            {questions[currentIndex].options.map((option, index) => (
              <li
                key={index}
                className={selectedOption === option ? "option-item option-active" : "option-item"}
                onClick={() => setSelectedOption(option)}
              >
                {option}
              </li>
            ))}
          </ul>

          <div className="button-row">
            <div className="left-buttons">
              <button className="btn btn-skip" onClick={handleSkip}>Skip</button>
            </div>
            <div className="right-buttons">
              <button className="btn btn-next" onClick={moveNext}>Next</button>
              <button className="btn btn-submit" onClick={() => handleSubmit()}>Submit</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default StudentQuiz;
