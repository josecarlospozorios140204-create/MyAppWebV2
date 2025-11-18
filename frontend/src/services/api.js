const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
const headers = (token) => token ? { Authorization: `Bearer ${token}` } : {};
export const registro = async (nombre, correo, contrasena) => { return fetch(`${API_URL}/usuarios/registro`, {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({nombre,correo,contrasena})}).then(r=>r.json()); };
export const login = async (correo, contrasena) => { return fetch(`${API_URL}/usuarios/login`, {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({correo,contrasena})}).then(r=>r.json()); };
export const obtenerPerfil = async (token) => { return fetch(`${API_URL}/usuarios/perfil`, { headers: headers(token) }).then(r=>r.json()); };
export const obtenerUsuarios = async (token) => { return fetch(`${API_URL}/admin/usuarios`, { headers: headers(token) }).then(r=>r.json()); };
export const cambiarRol = async (token,id,rol) => { return fetch(`${API_URL}/admin/usuarios/${id}/rol`, {method:'PUT', headers: {'Content-Type':'application/json', ...headers(token)}, body: JSON.stringify({rol})}).then(r=>r.json()); };
export const eliminarUsuarioAPI = async (token,id) => { return fetch(`${API_URL}/admin/usuarios/${id}`, { method:'DELETE', headers: headers(token) }).then(r=>r.json()); };
