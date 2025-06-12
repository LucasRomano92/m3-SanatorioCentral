import { Request, Response } from "express";

export const getAllUsers = async (req: Request, res: Response) => {
  await  res.status(200).send("Get all users");

};
export const getUserById = async (req: Request, res: Response) => {
  await  res.status(200).send("Obtain user by ID");
};

export const register = async (req: Request, res: Response) => {
  await  res.status(200).send("Registro de un nuevo usuario");
};
export const login = async (req: Request, res: Response) => {
  await  res.status(200).send("Login del usuario a la aplicacion");
};