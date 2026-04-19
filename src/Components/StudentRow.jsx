import { useState } from "react";
import "./StudentRow.css";

function StudentRow({ student, onUpdateScore }) {
  const [editScore, setEditScore] = useState(String(student.score));
  const isPass = student.score >= 40;

  function handleSave() {
    const parsed = parseInt(editScore);
    if (!isNaN(parsed) && parsed >= 0 && parsed <= 100) {
      onUpdateScore(student.id, parsed);
    }
  }

  return (
    <tr className="student-row">
      <td className="student-row__name">{student.name}</td>
      <td>
        <span className={isPass ? "student-row__score--pass" : "student-row__score--fail"}>
          {student.score}
        </span>
      </td>
      <td>
        <span className={`student-row__badge ${isPass ? "student-row__badge--pass" : "student-row__badge--fail"}`}>
          <span className={`student-row__dot ${isPass ? "student-row__dot--pass" : "student-row__dot--fail"}`}></span>
          {isPass ? "PASS" : "FAIL"}
        </span>
      </td>
      <td>
        <div className="student-row__update">
          <input
            className="student-row__input"
            type="number"
            min={0}
            max={100}
            value={editScore}
            onChange={(e) => setEditScore(e.target.value)}
          />
          <button className="student-row__save-btn" onClick={handleSave}>
            SAVE
          </button>
        </div>
      </td>
    </tr>
  );
}

export default StudentRow;