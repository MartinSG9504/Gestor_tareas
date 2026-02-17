import express from 'express';
import cors from 'cors';
import pool from './config/db.js'; 
import authRoutes from './routes/authRoutes.js';
import taskRoutes from './routes/taskRoutes.js';
import { auth } from "./middleware/authMiddleware.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/tasks', taskRoutes);

app.get('/health', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT 1');
    res.json({ status: 'ok', db: rows });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'DB no responde' });
  }
});

app.get('/protected', auth, (req, res) => {
  res.json({
    message: "Entraste",
    user: req.user
  });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Error interno del servidor" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});