import { Navigate, Route, Routes } from "react-router-dom";
import Start from "./pages/Start";
import CV from "./pages/CV";
import Resume from "./pages/Resume";
import Letter from "./pages/Letter";
import Header from "./components/Header";
import Footer from "./components/Footer";

const Routing = () => {
  return (
    <div className="app-shell">
      <Header />
      <main className="app-content">
        <Routes>
          <Route path="/" element={<Start />} />
          <Route path="/profil" element={<CV />} />
          <Route path="/cv" element={<Resume />} />
          <Route path="/brev" element={<Letter />} />
          <Route path="/brev/:company" element={<Letter />} />
          <Route path="*" element={<Navigate replace to="/" />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default Routing;
