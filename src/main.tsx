import ReactDOM from "react-dom/client";
import Routing from "./Routing.tsx";
import { BrowserRouter } from "react-router-dom";
import LanguageProvider from "./i18n/LanguageProvider.tsx";

import "./main.scss";

const basename = import.meta.env.BASE_URL.replace(/\/$/, "");

ReactDOM.createRoot(document.getElementById("root")!).render(
  <BrowserRouter basename={basename}>
    <LanguageProvider>
      <Routing />
    </LanguageProvider>
  </BrowserRouter>
);
