import ReactDOM from "react-dom/client";
import Routing from "./Routing.tsx";
import { BrowserRouter } from "react-router-dom";
import LanguageProvider from "./i18n/LanguageProvider.tsx";

import "./main.scss";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <LanguageProvider>
      <Routing />
    </LanguageProvider>
  </BrowserRouter>
);
