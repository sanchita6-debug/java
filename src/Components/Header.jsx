import "./Header.css";

function Header() {
  return (
    <div className="header">
      <p className="header__subtitle">— ACADEMIC TERMINAL V2.0 —</p>
      <h1 className="header__title">
        STUDENT <span className="header__title--accent">SCOREBOARD</span>
      </h1>
      <hr className="header__hr" />
    </div>
  );
}

export default Header;