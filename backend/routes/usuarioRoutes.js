// routes placeholder
import express from 'express';
import { registrarUsuario, loginUsuario } from '../controllers/usuarioController.js';

const router = express.Router();

// Ruta para registrar usuario
router.post('/registro', registrarUsuario);

// Ruta para iniciar sesión
router.post('/login', loginUsuario);

export default router;
