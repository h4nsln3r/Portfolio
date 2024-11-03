import Helmet from "react-helmet";
import { Navigate, Route, Routes } from "react-router-dom";
import Start from "./pages/Start";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Letter from "./pages/Letter";
import Contact from "./pages/Contact";
import CV from "./pages/CV";

export const PATHS = {
  START: "/portfolio/start",
  CV: "/portfolio/cv",
  LETTER: "/portfolio/letter",
  PROJECTS: "/portfolio/projects",
  CONTACT: "/portfolio/contact",
};

const Routing = () => {
  return (
    <div className="body">
      <Helmet>
        <title>Portfolio - Hannes Linnér</title>
      </Helmet>
      <Header />
      <main className="content">
        <Routes>
          <Route path={PATHS.START} element={<Start />} />
          <Route path={PATHS.CV} element={<CV />} />
          <Route path={PATHS.LETTER} element={<Letter />} />
          <Route path={PATHS.LETTER} element={<Letter />} />
          <Route path={PATHS.CONTACT} element={<Contact />} />
          <Route path="*" element={<Navigate replace to={PATHS.START} />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default Routing;
