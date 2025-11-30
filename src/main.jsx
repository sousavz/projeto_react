import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";// Importando estilos globais
import './index.css'
// componentes global
import { Footer } from "./components/Footer"
// paginas
import { Home } from "./pages/Home.jsx";
import { Destinos } from "./pages/Destinos.jsx";
import { Ofertas } from "./pages/Ofertas.jsx";
import { Contato } from "./pages/Contato.jsx"; 

ReactDOM.createRoot(document.getElementById("root")).render(  // ponto de entrada da aplicção
  <React.StrictMode>
    <BrowserRouter>
      <main className="main-content">
        <Routes>
           <Route path="/" element={<Home />} />
           <Route path="/Destinos" element={<Destinos />} />
           <Route path="/Ofertas" element={<Ofertas />} />
           <Route path="/Contato" element={<Contato />} />
        </Routes>
      </main>
      <Footer /> { }
    </BrowserRouter>
  </React.StrictMode>
);