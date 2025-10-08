import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import TerminosYCondiciones from "./pages/TerminosYCondiciones.jsx";
import AvisoPrivacidad from "./pages/AvisoPrivacidad.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/terminos-y-condiciones" element={<TerminosYCondiciones />} />
        <Route path="/aviso-de-privacidad" element={<AvisoPrivacidad />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
