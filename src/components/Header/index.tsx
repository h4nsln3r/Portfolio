import { Link, useLocation } from "react-router-dom";
import "./header.scss";

const Header = () => {
  const { pathname } = useLocation();
  const isCV = pathname === "/cv";

  return (
    <header className="header">
      <div className="header__brand">
        <p className="header__eyebrow">Portfolio 2026</p>
        <Link to="/" className="header__title-link">
          <h1 className="header__title">Hannes Linnér</h1>
        </Link>
      </div>
      <nav className="header__nav" aria-label="Main navigation">
        {isCV ? (
          <Link to="/">Hem</Link>
        ) : (
          <>
            <a href="#work">Projekt</a>
            <a href="#about">Om mig</a>
            <a href="#contact">Kontakt</a>
          </>
        )}
        <Link to="/cv" className={isCV ? "header__nav-active" : ""}>
          CV
        </Link>
      </nav>
    </header>
  );
};

export default Header;
