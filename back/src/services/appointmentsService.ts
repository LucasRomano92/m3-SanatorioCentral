import { ICreateAppointmentDTO } from "../dtos/IAppointmentDTO";
import { Appointment, AppointmentStatus } from "../entities/Appointment";
import { appointmentRepository, userRepository } from "../config/data-source";

// Obtener todos los turnos, opcionalmente filtrado por userId
export const getAllAppointmentsService = async (userId: number | null = null): Promise<Appointment[]> => {
  if (userId) {
    return await appointmentRepository.find({
      where: { user: { id: userId } },
      relations: ["user"],
    });
  } else {
    return await appointmentRepository.find({ relations: ["user"] });
  }
};

// Obtener un turno por ID
export const getAppointmentByIdService = async (id: number): Promise<Appointment> => {
  const appointment = await appointmentRepository.findOne({
    where: { id },
    relations: ["user"],
  });

  if (!appointment) {
    throw new Error("Appointment not found");
  }

  return appointment;
};

// Crear un nuevo turno
export const createAppointmentService = async (
  appointmentDTO: ICreateAppointmentDTO
): Promise<Appointment> => {
  // Validar que el usuario existe
  const foundUser = await userRepository.findOne({
    where: { id: appointmentDTO.userId },
  });

  if (!foundUser) {
    throw new Error("Usuario no encontrado");
  }

  const newAppointment = appointmentRepository.create({
    date: appointmentDTO.date,
    time: appointmentDTO.time,
    status: AppointmentStatus.ACTIVE,
    user: foundUser, // relación
  });

  return await appointmentRepository.save(newAppointment);
};

// Cancelar un turno por ID
export const cancelAppointmentService = async (id: number): Promise<number> => {
  const foundAppointment = await getAppointmentByIdService(id);

  if (foundAppointment.status === AppointmentStatus.CANCELLED) {
    throw new Error("El turno ya fue cancelado");
  }

  foundAppointment.status = AppointmentStatus.CANCELLED;
  await appointmentRepository.save(foundAppointment);

  return foundAppointment.id;
};
