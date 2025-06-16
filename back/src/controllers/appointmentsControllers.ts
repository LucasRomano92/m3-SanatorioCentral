import { Request, Response } from "express";
import {
  getAllappointmentsService,
  getAppointmentByIdService,
  createAppointmentService,
  cancelAppointmentService 
} from "../services/appoinmentsService";
import IAppointment from "../interfaces/IAppointment";


// GET /appointments
export const getAllAppointments = async (_req: Request, res: Response) => {
  try {
    const appointments : IAppointment [] = await getAllappointmentsService();
    res.status(200).json({
      data: appointments,
    });
    
  } catch (error: unknown) {
    res.status(500).json({
      message: error instanceof Error ? error.message : 'Unknown Error',
    });
  }
};

// GET /appointments/:id
export const getAppointmentById = async (req: Request, res: Response) => {
  try{
    const {id} = req.params;
    const appointment: IAppointment = await getAppointmentByIdService(Number(id));
    res.status(200).json({
      data: appointment,
    });
  }catch (error: unknown){
    res.status(500).json({
      message: error instanceof Error ? error.message : 'Unknown Error'
    });
  }
};

// POST /appointments/schedule
export const scheduleAppointment = async (req: Request, res: Response) => {
  try {
    const appointment: IAppointment = await createAppointmentService(req.body);
    res.status(200).json ({
      data: appointment,
    });
  
  } catch (error:unknown) {
    res.status(500).json({
      message: error instanceof Error ? error.message : 'Unknown Error'
    });
  }
};

// PUT /appointments/cancel/:id


export const cancelAppointment = async (req: Request, res: Response) => {
  try {
    const {id} = req.params;
    const appointmentId: number = await cancelAppointmentService(Number(id));
    res.status(200).json({
      message: 'Turno cancelado con exito',
      data:appointmentId,
    });
    
  } catch (error: unknown) {
    res.status(500).json({
      message: error instanceof Error ? error.message : 'Unkown Error',
    });
    
  }
};
