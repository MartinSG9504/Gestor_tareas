import { Router } from "express";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask
} from "../controllers/taskController.js";
import { auth } from "../middleware/authMiddleware.js";

const router = Router();

// Todas las rutas de tareas requieren autenticación
router.use(auth);

// GET /tasks → obtener todas las tareas del usuario
router.get("/", getTasks);

// POST /tasks → crear nueva tarea
router.post("/", createTask);

// PATCH /tasks/:id → actualizar una tarea
router.patch("/:id", updateTask);

// DELETE /tasks/:id → eliminar una tarea
router.delete("/:id", deleteTask);

export default router;
