import { Link } from "react-router-dom";
import Wave from "../Assets/Wave.svg"

// Altura estimada da onda  
const LINK_POSITION_FROM_BOTTOM = "130px"; 

//  Cor do link e background do footer
const LINK_TEXT_COLOR = "#3F3D56"; // Geralmente branco em backgrounds escuros
const FOOTER_BG = "#ECEFF2"; 

export function Footer() {
  return (
    <div style={{ 
      position: "relative",
      backgroundColor: FOOTER_BG,
      color: LINK_TEXT_COLOR,
      paddingTop: "60px",
      paddingBottom: "30px",
      textAlign: "center",
      zIndex: 10,

    }}> 
      
      {/* ... Imagem SVG da Onda  ... */}
      <img 
        src={Wave} 
        alt="Wave Decoration" 
        style={{ 
          width: "100%", 
          display: "block", 
          position: "absolute", 
          top: "0", 
          left: "0", 
          zIndex: "1" 
        }} 
      />

      {/* NAV (Links) */}
      <nav style={{ 
        position: "absolute",
        left: "0",      // Colado na esquerda
        right: "0",     // Colado na direita
        bottom: LINK_POSITION_FROM_BOTTOM, // Ajuste este valor
        zIndex: 15, 
        display: "flex", 
        justifyContent: "center", 
        gap: "40px", 
      }}>
        {/*  Aplicação da cor para os links */}
        <Link style={{ color: LINK_TEXT_COLOR, textDecoration: "none", fontWeight: "bold" }} to="/Destinos">Destinos</Link>
        <Link style={{ color: LINK_TEXT_COLOR, textDecoration: "none", fontWeight: "bold" }} to="/Ofertas">Ofertas</Link>
        <Link style={{ color: LINK_TEXT_COLOR, textDecoration: "none", fontWeight: "bold" }} to="/Contato">Contato</Link>
      </nav>

    </div>
  );
}
