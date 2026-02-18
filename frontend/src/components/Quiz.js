import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Quiz = () => {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [skipped, setSkipped] = useState([]);
  const [timer, setTimer] = useState(10);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/questions")
      .then(res => res.json())
      .then(data => setQuestions(data))
      .catch(err => console.error(err));
  }, []);

  useEffect(() => {
    if (!questions.length || current >= questions.length) return;
    if (timer === 0) handleNext(true);

    const interval = setInterval(() => setTimer(prev => prev - 1), 1000);
    return () => clearInterval(interval);
  }, [timer, questions, current]);

  const handleNext = (autoSkipped = false) => {
    if (autoSkipped && current < questions.length) {
      setSkipped(prev => [...prev, current]);
      setAnswers(prev => [...prev, { qIndex: current, ans: null }]);
    }

    if (current + 1 < questions.length) {
      setCurrent(current + 1);
      setTimer(10);
    } else {
      navigate("/result", { state: { questions, answers, skipped } });
    }
  };

  const selectAnswer = (index) => {
    setAnswers(prev => [...prev, { qIndex: current, ans: index }]);
    handleNext(false);
  };

  if (!questions.length) return <h2>Loading questions...</h2>;
  const q = questions[current];
  if (!q || !q.options.length) return <h2>Loading question...</h2>;

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <h2>Time Left: {timer} sec</h2>
      <h3>Q{current + 1}: {q.questionText}</h3>
      <div>
        {q.options.map((opt, i) => (
          <button key={i} onClick={() => selectAnswer(i)} style={{ display: "block", margin: "10px 0" }}>{opt}</button>
        ))}
      </div>
      <button onClick={() => handleNext(true)} style={{ marginTop: "10px" }}>Skip</button>
    </div>
  );
};

export default Quiz;
