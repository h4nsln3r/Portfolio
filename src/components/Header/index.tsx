import { Link } from "react-router-dom";
import { PATHS } from "../../Routing";
import Menu from "../Menu";

import "./header.scss";

export type Props = {};

const Header = ({}: Props) => {
  return (
    <header className="header">
      <div className="header__title">
        <Link to={PATHS.START}>
          <h1 className="title">Hannes Linnér</h1>
        </Link>
      </div>
      <Menu />
    </header>
  );
};

export default Header;
