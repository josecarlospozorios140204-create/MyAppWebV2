// admin routes placeholder
import express from 'express';
import { panelAdmin } from '../controllers/adminController.js';
import { verificarAutenticacion } from '../middleware/authMiddleware.js';

const router = express.Router();

// Ruta protegida para el panel de administrador
router.get('/panel', verificarAutenticacion, panelAdmin);

export default router;
