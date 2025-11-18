import express from "express";
import cors from "cors";
import db from "./config/db.js"; // conexión con MySQL
import usuarioRoutes from "./routes/usuarioRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import Usuario from "./models/Usuario.js"; // para sincronizar modelo

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Rutas
app.use("/api", usuarioRoutes);
app.use("/admin", adminRoutes);

// Ruta base
app.get("/", (req, res) => {
  res.send("Servidor backend conectado con React y MySQL");
});

// Puerto
const PORT = process.env.PORT || 5000;

// Función principal
const main = async () => {
  try {
    await db.authenticate();
    console.log("✅ Conectado correctamente a MySQL (miappdb)");

    await db.sync({ alter: true }); // sincroniza modelo sin borrar datos
    console.log("🗄️ Base de datos sincronizada");

    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Error al iniciar el servidor:", error.message);
  }
};

main();
