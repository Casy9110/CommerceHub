import { randomUUID } from "crypto";
import { Request, Response, NextFunction } from "express";

declare module "express-serve-static-core" {
  interface Request {
    requestId: string;
  }
}

export function requestIdMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  req.requestId = randomUUID();

  res.setHeader("X-Request-ID", req.requestId);

  next();
}