import { Request, Response, NextFunction } from "express";
import { logger } from "../config/logger.js";

export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) {
  logger.error({
    requestId: req.requestId,
    message: err.message,
    stack: err.stack,
  });

  res.status(500).json({
    error: err.message,
    requestId: req.requestId,
  });
}