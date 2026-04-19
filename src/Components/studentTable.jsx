import StudentRow from "./StudentRow";
import "./StudentTable.css";

function StudentTable({ students, onUpdateScore }) {
  return (
    <div className="student-table">
      <div className="student-table__header">
        <span className="student-table__label">STUDENT RECORDS</span>
        <span className="student-table__label">{students.length} entries</span>
      </div>
      <table className="student-table__table">
        <thead>
          <tr>
            <th>NAME</th>
            <th>SCORE</th>
            <th>STATUS</th>
            <th>UPDATE</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <StudentRow
              key={student.id}
              student={student}
              onUpdateScore={onUpdateScore}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;