import { createRoot } from "react-dom/client";
import { Providers } from "./providers";
import App from "./App.tsx";
import "./index.css";
import "./i18n/config"; // Initialize i18n

createRoot(document.getElementById("root")!).render(
  <Providers>
    <App />
  </Providers>,
);
