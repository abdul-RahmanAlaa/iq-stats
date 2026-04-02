import { createRoot } from "react-dom/client";
import Providers from "./providers";
import Router from "./router";
import "./index.css";
import "./i18n/config";

createRoot(document.getElementById("root")!).render(
  <Providers>
    <Router />
  </Providers>,
);
