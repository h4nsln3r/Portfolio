import Helmet from "react-helmet";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Start from "./pages/Start";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Letter from "./pages/Letter";
import Contact from "./pages/Contact";
import CV from "./pages/CV";

export const PATHS = {
  START: "/portfolio/start",
  CV: "/portfolio/CV",
  LETTER: "/portfolio/letter",
  CONTACT: "/portfolio/contact",
};

const Routing = () => {
  const location = useLocation();

  return (
    <div className="body">
      <Helmet>
        <title>Portfolio - Hannes Linnér</title>
      </Helmet>
      <Header />
      <Routes>
        <Route path={PATHS.START} element={<Start />} />
        <Route path={PATHS.CV} element={<CV />} />
        <Route path={PATHS.LETTER} element={<Letter />} />
        <Route path={PATHS.CONTACT} element={<Contact />} />
        <Route path="*" element={<Navigate replace to={PATHS.START} />} />
      </Routes>
      <Footer />
    </div>
  );
};

export default Routing;
