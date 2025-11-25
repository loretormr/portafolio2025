import { useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { FaLinkedin, FaGithub, FaPython, FaJs, FaCss3Alt, FaHtml5, FaReact, FaGitAlt, FaNode } from "react-icons/fa";
import { SiExpress, SiMongodb, SiVite } from "react-icons/si";

function App() {
  const [count, setCount] = useState(0);

  return (
<div className="d-flex flex-column justify-content-center align-items-center min-vh-100 bg-light">
<img
    src="/IMG_4466.jpg"
    alt="Foto de Loreto Romero Espinoza"
    className="rounded mb-3 shadow"
    style={{
      width: "180px",
      height: "180px",
      objectFit: "cover",
      background: "#fff",
      border: "4px solid #ddd"
    }}
  />
      <h1 className="mb-2 text-center">Loreto Romero Espinoza</h1>
      <p className="mb-3 text-center px-3" style={{ maxWidth: "480px" }}>
        Desarrolladora Web con experiencia en gestión de equipos, comunicación digital y desarrollo Fullstack JavaScript.<br />
        Te invito a revisar mis proyectos iniciales y redes sociales ⟲.
      </p>

  <a href="/CV_Loreto_Romero.pdf" download
     className="btn btn-primary btn-lg mi-boton mb-4">
    Descarga mi CV 😉
  </a>

  {/* BOTONES DE REDES */}
  <div className="d-flex gap-4 justify-content-center">
    <a
      href="https://www.linkedin.com/in/loretoromero/"
      target="_blank"
      rel="noopener noreferrer"
      className="btn btn-outline-primary d-flex align-items-center gap-2"
      style={{ minWidth: "140px" }}
    >
      <FaLinkedin size={22} />
      LinkedIn
    </a>
    <a
      href="https://github.com/loretormr"
      target="_blank"
      rel="noopener noreferrer"
      className="btn btn-outline-dark d-flex align-items-center gap-2"
      style={{ minWidth: "140px" }}
    >
      <FaGithub size={22} />
      GitHub
    </a>
  </div>
  {/* Fila única de tecnologías */}
<div className="d-flex flex-row flex-wrap justify-content-center align-items-center gap-4 mt-4 mb-4">
  <FaPython size={38} color="#3776AB" title="Python" />
  <FaJs size={38} color="#F7DF1E" title="JavaScript" />
  <FaCss3Alt size={38} color="#2965f1" title="CSS3" />
  <FaHtml5 size={38} color="#e34c26" title="HTML5" />
  <FaReact size={38} color="#61DBFB" title="React" />
  <SiVite size={38} color="#646CFF" title="Vite" />
  <FaGitAlt size={38} color="#F1502F" title="Git" />
  <SiExpress size={38} color="#000" title="Express" />
  <FaNode size={38} color="#68a063" title="Node.js" />
  <SiMongodb size={38} color="#4DB33D" title="MongoDB" />
</div>
<div className="container py-5">
  <h2 className="text-center mb-5">Proyectos</h2>
  <div className="row justify-content-center">
  <div className="card" style={{ width: "18rem" }}>
    <img src="/21.jpg" className="card-img-top" alt="Imagen del proyecto"/>
  <div className="card-body">
    <h5 className="card-title">Landing Page "Donde Pepe"</h5>
    <p className="card-text">Uno de mis primeros acercamientos a React, Vite y Bootstrap. Consiste en un landing page de un restaurant ficticio, con platos y formulario de reserva </p>
    <a href="https://loretormr.github.io/menu.restaurant/" target="blank" className="btn btn-primary">Visítalo</a>
  </div>
</div>
  </div>
</div>
</div>
  )
} 

export default App