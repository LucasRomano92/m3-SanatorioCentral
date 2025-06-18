import { Router, Request, Response } from "express";

const testRouter = Router();

testRouter.get("/ping", (_req: Request, res: Response) => {
  return res.status(200).json({ message: "pong" });
});

export default testRouter;
