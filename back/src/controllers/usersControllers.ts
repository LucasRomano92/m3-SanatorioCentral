import { Request, Response } from "express";
import {
  getAllUsersService,
  getUserByIdService,
  createUserService,
} from "../services/usersService";
import { validateCredential } from "../services/credentialsService";
import { IUserCreateDTO } from "../dtos/IUserDTO";
import { Credential } from "../entities/Credential";
import { userRepository } from "../config/data-source";

// GET /users
export const getAllUsers = async (_req: Request, res: Response): Promise<void> => {
  try {
    const users = await getAllUsersService();
    res.status(200).json({ data: users });
  } catch (error: unknown) {
    res.status(500).json({
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
};

// GET /users/:id
export const getUserById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const user = await getUserByIdService(Number(id));
    res.status(200).json({ data: user });
  } catch (error: unknown) {
    res.status(404).json({
      message: error instanceof Error ? error.message : "User not found",
    });
  }
};

// POST /users/register
export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const userDTO: IUserCreateDTO = req.body;
    const newUser = await createUserService(userDTO);
    res.status(201).json({ data: newUser });
  } catch (error: unknown) {
    if (
      error instanceof Error &&
      (error.message.includes("duplicate key value") ||
        error.message.includes("unique constraint"))
    ) {
      res
        .status(400)
        .json({ message: "El email o el nombre de usuario ya está en uso" });
    } else {
      res.status(400).json({
        message: error instanceof Error ? error.message : "Error inesperado",
      });
    }
  }
};

// POST /users/login
export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { username, password } = req.body;

    const credential: Credential = await validateCredential(username, password);

    const user = await userRepository.findOne({
      where: { credential: { id: credential.id } },
    });

    if (!user) {
      res
        .status(404)
        .json({ message: "No se encontró un usuario asociado a las credenciales" });
      return;
    }

    res.status(200).json({
      login: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        birthdate: user.birthdate,
        nDni: user.nDni,
      },
    });
  } catch (error: unknown) {
    res.status(400).json({
      message: error instanceof Error ? error.message : "Usuario o contraseña incorrectos",
    });
  }
};
