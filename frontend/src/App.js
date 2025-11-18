import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Login from './Componentes/Login';
import Registro from './Componentes/Registro';
import Panel from './Componentes/Panel';
import './Componentes/App.css';

function App() {
  return (
    <Router>
      <div className="container">
        <h2>👤 Sistema de Usuarios y Roles</h2>
        <nav>
          <Link to="/login">Login</Link>
          <Link to="/registro" style={{ marginLeft: 15 }}>Registro</Link>
        </nav>
        <hr />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/dashboard" element={<Panel />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
