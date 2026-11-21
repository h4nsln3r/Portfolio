import { useLang } from "../../i18n/language";
import "./footer.scss";

const Footer = () => {
  const { lang } = useLang();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>{lang === "sv" ? "Byggd med" : "Built with"} React + TypeScript + SCSS + Vite</p>
      <a href="mailto:hannes.linner@gmail.com">hannes.linner@gmail.com</a>
      <p>© {currentYear} Hannes Linnér</p>
    </footer>
  );
};

export default Footer;
