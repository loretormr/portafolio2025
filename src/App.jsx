import { useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { FaLinkedin, FaGithub } from "react-icons/fa";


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
        Desarrolladora Web Junior con experiencia en gestión de equipos,<br />
        comunicación digital y desarrollo Fullstack JavaScript.<br />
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
</div>
  )
} 

export default App