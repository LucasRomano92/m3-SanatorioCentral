import bcrypt from "bcryptjs";
import { Credential } from "../entities/Credential";
import { credentialRepository } from "../repositories/credentialRepository";

// Crear una nueva credencial y devolver el objeto completo (para asociarlo a un User)
export const createCredential = async (
  username: string,
  password: string
): Promise<Credential> => {
  const hashPassword = await bcrypt.hash(password, 10);

  const newCredential = credentialRepository.create({
    username,
    password: hashPassword,
  });

  return await credentialRepository.save(newCredential);
};

// Validar credencial al hacer login
export const validateCredential = async (
  username: string,
  password: string
): Promise<Credential> => {
  const foundCredential: Credential | null = await credentialRepository.findOne({
    where: { username },
  });

  if (!foundCredential) {
    throw new Error("El usuario ingresado no existe");
  }

  const isPasswordValid = await bcrypt.compare(password, foundCredential.password);

  if (!isPasswordValid) {
    throw new Error("La contraseña es incorrecta");
  }

  return foundCredential;
};
