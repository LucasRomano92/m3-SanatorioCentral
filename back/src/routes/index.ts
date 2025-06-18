import { Router } from "express";
import usersRouter from "./usersRouter";
import appointmentsRouter from "./appointmentsRouter";




const router = Router();

// Usuarios
router.use("/user", usersRouter);   // Esto hace que /register funcione como /user/register
router.use("/users", usersRouter);  // Esto hace que /login funcione como /users/login

// Turnos → ahora se llaman appointments ✅
router.use("/appointments", appointmentsRouter); // /appointments/schedule, etc.

export default router;
