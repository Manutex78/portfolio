import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { inject } from "@vercel/analytics";
import "./styles.css";
import App from "./App";
import { LanguageProvider } from "./i18n/LanguageContext";
import { loadInsights } from "./lib/insights";

inject();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StrictMode>
);

loadInsights();
