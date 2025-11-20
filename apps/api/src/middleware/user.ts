// src/middleware/user.ts
import { Request, Response, NextFunction } from "express";

declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}

export function attachUserId(req: Request, _res: Response, next: NextFunction) {
  const id = req.header("X-User-Id");
  if (id && typeof id === "string") req.userId = id;
  next();
}
