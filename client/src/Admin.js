import React, { useState, useEffect } from "react";
import axios from "axios";

function Admin() {
  const [questions, setQuestions] = useState([]);
  const [questionText, setQuestionText] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correctOption, setCorrectOption] = useState("");
  const [editId, setEditId] = useState(null);

  const API_URL = "http://localhost:5000/api/questions";

  const fetchQuestions = () => {
    axios.get(API_URL)
      .then(res => setQuestions(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchQuestions();
  }, []);

  const handleSubmit = () => {
    const questionData = { questionText, options, correctOption };

    if (editId) {
      axios.put(`${API_URL}/${editId}`, questionData)
        .then(() => {
          fetchQuestions();
          resetForm();
        })
        .catch(err => console.error(err));
    } else {
      axios.post(API_URL, questionData)
        .then(() => {
          fetchQuestions();
          resetForm();
        })
        .catch(err => console.error(err));
    }
  };

  const handleDelete = (id) => {
    axios.delete(`${API_URL}/${id}`)
      .then(() => fetchQuestions())
      .catch(err => console.error(err));
  };

  const handleEdit = (q) => {
    setEditId(q._id);
    setQuestionText(q.questionText);
    setOptions(q.options);
    setCorrectOption(q.correctOption);
  };

  const resetForm = () => {
    setEditId(null);
    setQuestionText("");
    setOptions(["", "", "", ""]);
    setCorrectOption("");
  };

  return (
    <div style={{ maxWidth: "700px", margin: "30px auto" }}>
      <h1>📝 Admin Panel - Quiz Questions</h1>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Question Text"
          value={questionText}
          onChange={(e) => setQuestionText(e.target.value)}
          style={{ width: "100%", marginBottom: "10px" }}
        />

        {options.map((opt, idx) => (
          <input
            key={idx}
            type="text"
            placeholder={`Option ${idx + 1}`}
            value={opt}
            onChange={(e) => {
              const newOpts = [...options];
              newOpts[idx] = e.target.value;
              setOptions(newOpts);
            }}
            style={{ width: "100%", marginBottom: "5px" }}
          />
        ))}

        <input
          type="text"
          placeholder="Correct Option"
          value={correctOption}
          onChange={(e) => setCorrectOption(e.target.value)}
          style={{ width: "100%", marginBottom: "10px" }}
        />

        <button onClick={handleSubmit} style={{ padding: "10px 15px", cursor: "pointer" }}>
          {editId ? "Update Question" : "Add Question"}
        </button>
        {editId && (
          <button onClick={resetForm} style={{ padding: "10px 15px", marginLeft: "10px" }}>
            Cancel Edit
          </button>
        )}
      </div>

      <h2>Existing Questions:</h2>
      <ul>
        {questions.map((q) => (
          <li key={q._id} style={{ marginBottom: "10px" }}>
            <b>{q.questionText}</b> | Correct: {q.correctOption} &nbsp;
            <button onClick={() => handleEdit(q)}>Edit</button> &nbsp;
            <button onClick={() => handleDelete(q._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Admin;
