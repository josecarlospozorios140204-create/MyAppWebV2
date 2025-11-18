// middleware placeholder
export const verificarAutenticacion = (req, res, next) => {
  const usuario = req.headers['usuario'];
  if (!usuario) {
    return res.status(403).json({ mensaje: 'Acceso denegado' });
  }
  next();
};
