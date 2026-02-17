import { Router } from "express";
import { register, login } from "../controllers/authController.js";

const router = Router();

// POST /auth/register → registrar nuevo usuario
router.post("/register", register);

// POST /auth/login → iniciar sesión
router.post("/login", login);

export default router;
