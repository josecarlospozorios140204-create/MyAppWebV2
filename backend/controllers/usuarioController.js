// controlador placeholder
import Usuario from '../models/Usuario.js';

export const registrarUsuario = async (req, res) => {
  try {
    const { nombre, correo, password, rol } = req.body;
    const nuevoUsuario = await Usuario.create({
      nombre,
      correo,
      contraseña: password,
      rol
    });
    res.status(201).json({ usuario: nuevoUsuario });
  } catch (error) {
  console.error("❌ Error al registrar usuario:", error.message);
  res.status(500).json({ mensaje: 'Error al registrar usuario', error: error.message });
}

};

export const loginUsuario = async (req, res) => {
  try {
    const { correo, password } = req.body;
    const usuario = await Usuario.findOne({ where: { correo } });

    if (!usuario || usuario.contraseña !== password) {
      return res.status(401).json({ mensaje: 'Credenciales inválidas' });
    }

    res.status(200).json({ usuario });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al iniciar sesión', error });
  }
};
