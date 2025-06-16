import { IUser } from "../interfaces/IUsers";
import { createCredential } from "./credentialsService";
import { IUserResponseDTO, IUserCreateDTO } from "../dtos/IUserDTO";

const usersDB: IUser[] = [
  {
    id: 1,
    name: "Lucas Romano",
    email: "lucas@gmail.com",
    birthdate: new Date("1992-05-15"),
    nDni: 12345678,
    credentialsId: 1,
  },
  {
    id: 2,
    name: "Juan Perez",
    email: "juanperez@gmail.com",
    birthdate: new Date("1985-10-20"),
    nDni: 87654321,
    credentialsId: 2,
  },
  {
    id: 3,
    name: "Maria Lopez",
    email: "marialopez@gmail.com",
    birthdate: new Date("1990-03-05"),
    nDni: 11223344,
    credentialsId: 3,
  },
];

let userId = 4;

export const getAllUsersService = async (): Promise<IUserResponseDTO[]> => {
  return usersDB.map((user) => ({
    id: user.id,
    name: user.name,
    email: user.email,
    birthdate: user.birthdate,
    nDni: user.nDni,
  }));
};

export const getUserByIdService = async (id: number): Promise<IUserResponseDTO> => {
  const user = usersDB.find(u => u.id === id);
  if (!user) throw new Error("User not found");

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    birthdate: user.birthdate,
    nDni: user.nDni,
  };
};


export const createUser = async (
  userDTO: IUserCreateDTO
): Promise<IUserResponseDTO> => {
  const newCredentialId = await createCredential(
    userDTO.username,
    userDTO.password
  );

  const newUser: IUser = {
    id: userId,
    name: userDTO.name,
    email: userDTO.email,
    birthdate: userDTO.birthdate,
    nDni: userDTO.nDni,
    credentialsId: newCredentialId,
  };

  userId++;
  usersDB.push(newUser);

  return {
    id: newUser.id,
    name: newUser.name,
    email: newUser.email,
    birthdate: newUser.birthdate,
    nDni: newUser.nDni,
  };
};

