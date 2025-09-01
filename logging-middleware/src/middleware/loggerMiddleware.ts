import { Request, Response, NextFunction } from "express";
import { Log } from "../logger"; // Ensure this import is correct

export function requestLogger(req: Request, res: Response, next: NextFunction) {
  if (typeof Log === "function") { // Ensure Log is a valid function
    Log("backend", "info", "middleware", `Incoming ${req.method} ${req.url}`);
  } else {
    console.error("Log function is not defined or imported correctly.");
  }
  next();
}