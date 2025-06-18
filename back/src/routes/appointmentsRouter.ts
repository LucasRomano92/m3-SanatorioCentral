import { Router } from "express";
import {
  cancelAppointment,
  getAllAppointments,
  getAppointmentById,
  scheduleAppointment,
} from "../controllers/appointmentsControllers";

const appointmentsRouter = Router();

// GET /appointments
appointmentsRouter.get("/", getAllAppointments);

// GET /appointments/:id
appointmentsRouter.get("/:id", getAppointmentById);

// POST /appointments/schedule
appointmentsRouter.post("/schedule", scheduleAppointment);

// PUT /appointments/cancel/:id
appointmentsRouter.put("/cancel/:id", cancelAppointment);

export default appointmentsRouter;
