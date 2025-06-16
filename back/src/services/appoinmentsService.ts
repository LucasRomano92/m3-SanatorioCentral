import IAppointment from '../interfaces/IAppointment';
import { ICreateAppointmentDTO } from '../dtos/IAppointmentDTO';

const appointmentsDB: IAppointment[] = [
  {
    id: 1,
    userId: 1,
    date: new Date("2023-10-01T10:00:00"),
    status: "active",
    time: "10:00",
  },
  {
    id: 2,
    userId: 2,
    date: new Date("2023-10-01T11:00:00"),
    status: "active",
    time: "11:00",
  },
  {
    id: 3,
    userId: 1,
    date: new Date("2023-10-01T12:00:00"),
    status: "cancelled",
    time: "12:00",
  },
];

let appointmentId = 4;

export const getAllappointmentsService = async (): Promise<IAppointment[]> => {
  return appointmentsDB;
};

export const getAppointmentByIdService = async (id: number): Promise<IAppointment> => {
  const foundAppointment = appointmentsDB.find(appointment => appointment.id === id);
  if (!foundAppointment) throw new Error('Appointment not found');
  return foundAppointment;
};

export const createAppointmentService = async (
  appointmentDTO: ICreateAppointmentDTO
): Promise<IAppointment> => {
  const newAppointment: IAppointment = {
    id: appointmentId,
    date: appointmentDTO.date,
    time: appointmentDTO.time,
    userId: appointmentDTO.userId,
    status: appointmentDTO.status,
  };

  appointmentId++;
  appointmentsDB.push(newAppointment);
  return newAppointment;
};
export const cancelAppointmentService = async (id: number): Promise<number> => {
  const foundAppointment = await getAppointmentByIdService(id);

  if (foundAppointment.status === "cancelled") {
    throw new Error("El turno ya fue cancelado");
  }

  foundAppointment.status = "cancelled";
  return foundAppointment.id;
};
