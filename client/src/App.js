import React, { useState } from "react";
import StudentQuiz from "./StudentQuiz";
import Admin from "./Admin";

function App() {
  const [view, setView] = useState("student"); // "student" or "admin"

  return (
    <div>
      <div style={{ textAlign: "center", margin: "20px" }}>
        <button onClick={() => setView("student")}>Student Quiz</button>
        <button onClick={() => setView("admin")} style={{ marginLeft: "10px" }}>Admin Panel</button>
      </div>

      {view === "student" ? <StudentQuiz /> : <Admin />}
    </div>
  );
}

export default App;
