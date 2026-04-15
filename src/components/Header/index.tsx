import "./header.scss";

const Header = () => {
  return (
    <header className="header">
      <div className="header__brand">
        <p className="header__eyebrow">Portfolio 2026</p>
        <h1 className="header__title">Hannes Linnér</h1>
      </div>
      <nav className="header__nav" aria-label="Main navigation">
        <a href="#work">Projekt</a>
        <a href="#about">Om mig</a>
        <a href="#contact">Kontakt</a>
      </nav>
    </header>
  );
};

export default Header;
