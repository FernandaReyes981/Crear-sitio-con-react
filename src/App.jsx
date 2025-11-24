import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Biblioteca from "./pages/Biblioteca";
import AcercaDe from "./pages/AcercaDe";

export default function App() {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f5e6ff" }}>
      <nav className="navbar navbar-expand-lg" style={{ backgroundColor: "#6a0dad" }}>
        <div className="container-fluid">
          <Link className="navbar-brand text-white fw-bold" to="/">
            Biblioteca React
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#menu"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="menu">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link text-white" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-white" to="/biblioteca">Biblioteca</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-white" to="/acerca-de">Acerca de</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="p-4" style={{ backgroundColor: "#f5e6ff", minHeight: "100vh" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/biblioteca" element={<Biblioteca />} />
          <Route path="/acerca-de" element={<AcercaDe />} />
        </Routes>
      </div>
    </div>
  );
}

