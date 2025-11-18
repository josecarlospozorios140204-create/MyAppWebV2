import React, { useState } from "react";
import axios from "axios";

const Register = () => {
  const [form, setForm] = useState({
    nombre: "",
    correo: "",
    password: "",
    rol: "usuario"
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/registro", form);
      alert("✅ Usuario registrado con éxito");
    } catch (error) {
      alert("❌ Error al registrar usuario");
    }
  };

  return (
    <div>
      <h3>Registro de Usuario</h3>
      <form onSubmit={handleSubmit}>
        <input name="nombre" placeholder="Nombre" onChange={handleChange} /><br />
        <input name="correo" type="email" placeholder="Correo" onChange={handleChange} /><br />
        <input name="password" type="password" placeholder="Contraseña" onChange={handleChange} /><br />
        <select name="rol" onChange={handleChange}>
          <option value="usuario">Usuario</option>
          <option value="admin">Administrador</option>
        </select><br />
        <button type="submit">Registrar</button>
      </form>
    </div>
  );
};

export default Register;
