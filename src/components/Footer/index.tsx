import "./footer.scss";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>Byggd med React + TypeScript + SCSS + Vite</p>
      <a href="mailto:hannes.linner@gmail.com">hannes.linner@gmail.com</a>
      <p>© {currentYear} Hannes Linnér</p>
    </footer>
  );
};

export default Footer;
