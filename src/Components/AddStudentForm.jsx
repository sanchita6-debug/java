import { useState } from "react";
import "./AddStudentForm.css";

function AddStudentForm({ onAdd }) {
  const [name, setName] = useState("");
  const [score, setScore] = useState("");
  const [error, setError] = useState("");

  function handleSubmit() {
    const parsed = parseInt(score);
    if (!name.trim()) {
      setError("Please enter a student name.");
      return;
    }
    if (isNaN(parsed) || parsed < 0 || parsed > 100) {
      setError("Score must be a number between 0 and 100.");
      return;
    }
    onAdd(name.trim(), parsed);
    setName("");
    setScore("");
    setError("");
  }

  return (
    <div className="add-form">
      <div className="add-form__header">
        <span className="add-form__label">● REGISTER STUDENT</span>
        <span className="add-form__label">ADD ENTRY</span>
      </div>
      <div className="add-form__row">
        <input
          className="add-form__input"
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="add-form__input"
          type="number"
          placeholder="Score (0-100)"
          value={score}
          min={0}
          max={100}
          onChange={(e) => setScore(e.target.value)}
        />
        <button className="add-form__btn" onClick={handleSubmit}>
          + ADD
        </button>
      </div>
      {error && <p className="add-form__error">{error}</p>}
    </div>
  );
}

export default AddStudentForm;