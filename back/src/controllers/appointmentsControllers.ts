import { Request, Response } from "express";

export const getAllAppointments = async (req: Request, res: Response) => {
  res.status(200).send("Listado de turnos");
};
export const getAppointmentById = async (req: Request, res: Response) => {
  res.status(200).send("turnos por ID");
};
export const scheduleAppointment = async (req: Request, res: Response) => {
  res.status(200).send("Turno agendado");
};
export const cancelAppointment = async (req: Request, res: Response) => {
  res.status(200).send("Cancel an appointment");
};