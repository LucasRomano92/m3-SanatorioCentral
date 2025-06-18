import { Request, Response } from "express";
import {
  getAllAppointmentsService,
  getAppointmentByIdService,
  createAppointmentService,
  cancelAppointmentService,
} from "../services/appointmentsService";

// GET /appointments
export const getAllAppointments = async (_req: Request, res: Response): Promise<void> => {
  try {
    const appointments = await getAllAppointmentsService();

    if (!appointments || appointments.length === 0) {
      res.status(404).json({ message: "No se encontraron turnos" });
      return;
    }

    res.status(200).json({ data: appointments });
  } catch (error: unknown) {
    res.status(500).json({
      message: error instanceof Error ? error.message : "Error desconocido",
    });
  }
};

// GET /appointments/:id
export const getAppointmentById = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      res.status(400).json({ message: "ID inválido" });
      return;
    }

    const appointment = await getAppointmentByIdService(id);
    res.status(200).json({ data: appointment });
  } catch (error: unknown) {
    res.status(404).json({
      message: error instanceof Error ? error.message : "Turno no encontrado",
    });
  }
};

// POST /appointments/schedule
export const scheduleAppointment = async (req: Request, res: Response): Promise<void> => {
  try {
    const appointment = await createAppointmentService(req.body);
    res.status(201).json({ data: appointment });
  } catch (error: unknown) {
    res.status(400).json({
      message: error instanceof Error ? error.message : "Error al agendar el turno",
    });
  }
};

// PUT /appointments/cancel/:id
export const cancelAppointment = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      res.status(400).json({ message: "ID inválido" });
      return;
    }

    const cancelledId = await cancelAppointmentService(id);
    res.status(200).json({ cancelledId });
  } catch (error: unknown) {
    res.status(404).json({
      message: error instanceof Error ? error.message : "No se pudo cancelar el turno",
    });
  }
};
