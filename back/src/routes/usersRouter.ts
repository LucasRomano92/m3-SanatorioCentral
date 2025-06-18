import { Router } from "express";
import { getAllUsers, getUserById, register, login } from "../controllers/usersControllers";

const usersRouter = Router();

usersRouter.post("/register", register); // final: /user/register
usersRouter.post("/login", login);       // final: /users/login
usersRouter.get("/", getAllUsers);
usersRouter.get("/:id", getUserById);

export default usersRouter;
