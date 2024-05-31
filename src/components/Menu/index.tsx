import { Link } from "react-router-dom";
import { PATHS } from "../../Routing";
import "./menu.scss";

const Menu = () => {
  return (
    <nav className="menu">
      <ul>
        <li>
          <Link to={PATHS.CV}>CV</Link>
        </li>
        <li>
          <Link to={PATHS.LETTER}>LETTER</Link>
        </li>
        <li>
          <Link to={PATHS.CONTACT}>CONTACT</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Menu;
