import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Result = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) return <h2>No result data found</h2>;

  const { questions, answers } = state;

  const score = answers.reduce((acc, a) => {
    if (a.ans === questions[a.qIndex].correctOption) return acc + 1;
    return acc;
  }, 0);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Exam Result</h1>
      <h2>Score: {score} / {questions.length}</h2>
      <div>
        {questions.map((q, i) => {
          const userAns = answers.find(a => a.qIndex === i)?.ans;
          return (
            <div key={i} style={{ margin: "10px 0", padding: "10px", border: "1px solid #ccc" }}>
              <p><b>Q{i+1}:</b> {q.questionText}</p>
              <p>Your answer: {userAns === null ? "Skipped" : q.options[userAns]}</p>
              <p>Correct answer: {q.options[q.correctOption]}</p>
            </div>
          )
        })}
      </div>
      <button onClick={() => navigate("/")}>Back to Start</button>
    </div>
  );
};

export default Result;
