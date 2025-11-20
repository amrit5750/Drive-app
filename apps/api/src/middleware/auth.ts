import { Request, Response, NextFunction } from "express";
import { prisma } from "../prisma";

declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}

export async function attachUser(
  req: Request,
  _res: Response,
  next: NextFunction
) {
  // for dev: take ID from header (frontend already does "X-User-Id": "demo-user")
  const externalId = req.header("X-User-Id") || "demo-user";

  // attach or create user row for analytics/scoping
  const user = await prisma.user.upsert({
    where: { externalId },
    update: {},
    create: { externalId },
  });

  req.userId = user.id;
  next();
}
