import { Navigate, Route, Routes } from "react-router-dom";
import Start from "./pages/Start";
import Header from "./components/Header";
import Footer from "./components/Footer";

const Routing = () => {
  return (
    <div className="app-shell">
      <Header />
      <main className="app-content">
        <Routes>
          <Route path="/" element={<Start />} />
          <Route path="*" element={<Navigate replace to="/" />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default Routing;
