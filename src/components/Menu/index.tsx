import "./menu.scss";

const Menu = () => {
  return (
    <nav className="menu">
      <ul>
        <li>
          <a href="#work">Projekt</a>
        </li>
        <li>
          <a href="#about">Om mig</a>
        </li>
        <li>
          <a href="#contact">Kontakt</a>
        </li>
      </ul>
    </nav>
  );
};

export default Menu;
