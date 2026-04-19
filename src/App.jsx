import { useState, useRef } from "react";
import Header from "./components/Header";
import AddStudentForm from "./components/AddStudentForm";
import StatsBar from "./Components/StatsBar";
import StudentTable from "./components/StudentTable";
import "./App.css";

const initialStudents = [
  { id: 1, name: "Aman", score: 78 },
  { id: 2, name: "Riya", score: 45 },
  { id: 3, name: "Karan", score: 90 },
  { id: 4, name: "Neha", score: 68 },
];

function App() {
  const [students, setStudents] = useState(initialStudents);
  const nextId = useRef(initialStudents.length + 1);

  function addStudent(name, score) {
    setStudents((prev) => [
      ...prev,
      { id: nextId.current++, name, score },
    ]);
  }

  function updateScore(id, newScore) {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, score: newScore } : s))
    );
  }

  return (
    <div className="app">
      <Header />
      <AddStudentForm onAdd={addStudent} />
      <StatsBar students={students} />
      <StudentTable students={students} onUpdateScore={updateScore} />
    </div>
  );
}

export default App;