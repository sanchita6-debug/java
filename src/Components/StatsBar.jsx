import "./StatsBar.css";

function StatsBar({ students }) {
  const total = students.length;
  const passed = students.filter((s) => s.score >= 40).length;
  const avg =
    total > 0
      ? Math.round(students.reduce((acc, s) => acc + s.score, 0) / total)
      : 0;

  return (
    <div className="stats-bar">
      <div className="stats-bar__card">
        <p className="stats-bar__label">TOTAL</p>
        <p className="stats-bar__value">{total}</p>
      </div>
      <div className="stats-bar__card">
        <p className="stats-bar__label">PASSED</p>
        <p className="stats-bar__value">{passed}</p>
      </div>
      <div className="stats-bar__card">
        <p className="stats-bar__label">AVG SCORE</p>
        <p className="stats-bar__value">{avg}</p>
      </div>
    </div>
  );
}

export default StatsBar;