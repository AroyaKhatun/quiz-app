import React from "react";
import { useNavigate } from "react-router-dom";

const Instruction = () => {
  const navigate = useNavigate();
  const startExam = () => navigate("/quiz");

  return (
    <div style={{ padding: "20px" }}>
      <h1>Exam Instructions</h1>
      <ul>
        <li>Total 5 random questions</li>
        <li>Each question has 4 options</li>
        <li>10 seconds per question</li>
        <li>You can Skip or Next</li>
        <li>Exam auto-submits on timeout</li>
      </ul>
      <button onClick={startExam}>Start Exam</button>
    </div>
  );
};

export default Instruction;
