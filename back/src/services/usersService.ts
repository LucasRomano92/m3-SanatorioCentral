import { IUserCreateDTO, IUserResponseDTO } from "../dtos/IUserDTO";
import { createCredential } from "./credentialsService";
import { User } from "../entities/user";
import { Credential } from "../entities/Credential";
import { AppDataSource, userRepository } from "../config/data-source";
import { EntityManager } from "typeorm";

// Obtener todos los usuarios
export const getAllUsersService = async (): Promise<IUserResponseDTO[]> => {
  const users: User[] = await userRepository.find();
  return users.map((user) => ({
    id: user.id,
    name: user.name,
    email: user.email,
    birthdate: user.birthdate,
    nDni: user.nDni,
    appointments: user.appointments
  }));
};

// Obtener un usuario por ID (con sus turnos si querés)
export const getUserByIdService = async (id: number): Promise<IUserResponseDTO> => {
  const user: User | null = await userRepository.findOne({
    where: { id },
    relations: {appointments: true}, // si querés traer los turnos también
  });

  if (!user) throw new Error("User not found");

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    birthdate: user.birthdate,
    nDni: user.nDni,
    appointments: user.appointments,
    // podrías incluir appointments si el DTO lo permite
  };
};

// Crear un nuevo usuario y sus credenciales en una transacción
export const createUserService = async (
  userDTO: IUserCreateDTO
): Promise<IUserResponseDTO> => {
  const result = await AppDataSource.transaction(async (entityManager: EntityManager) => {
    // 1. Crear credencial (función externa, se asume que hace su propio save)
    const newCredential: Credential = await createCredential(userDTO.username, userDTO.password);

    // 2. Crear el usuario con referencia a la credencial creada
    const newUser: User = entityManager.create(User, {
      name: userDTO.name,
      email: userDTO.email,
      birthdate: userDTO.birthdate,
      nDni: userDTO.nDni,
      credential: newCredential,
    });

    // 3. Guardar el usuario en la DB
    return await entityManager.save(User, newUser);
  });

  // 4. Devolver DTO de respuesta
  return {
    id: result.id,
    name: result.name,
    email: result.email,
    birthdate: result.birthdate,
    nDni: result.nDni,
    appointments: result.appointments
  };
};
