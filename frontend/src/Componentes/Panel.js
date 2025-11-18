import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Panel = () => {
  const [usuario, setUsuario] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem("usuario");
    if (userData) {
      setUsuario(JSON.parse(userData));
    }
  }, []);

  const cerrarSesion = () => {
    localStorage.removeItem("usuario");
    navigate("/login");
  };

  if (!usuario) return <h3>🔒 Debes iniciar sesión para acceder al panel</h3>;

  return (
    <div className="container">
      <h2>👋 Bienvenido, {usuario.nombre}</h2>
      <p>Rol: <strong>{usuario.rol}</strong></p>

      <div className="panel-box">
        {usuario.rol === "admin" ? (
          <>
            <h3>🛠️ Panel de Administrador</h3>
            <p>Aquí puedes gestionar usuarios, roles, y configuraciones del sistema.</p>
          </>
        ) : (
          <>
            <h3>📄 Panel de Usuario</h3>
            <p>Puedes ver tu perfil, actualizar tu información y explorar contenido.</p>
          </>
        )}
      </div>

      <button onClick={cerrarSesion} style={{ marginTop: "20px" }}>
        🔓 Cerrar sesión
      </button>
    </div>
  );
};

export default Panel;
