import { Router } from "express";
import { prisma } from "../database/prisma.js";

export function healthCheckRoutes() {

    const router = Router();
    router.get("/", async (req, res) => {
        try {
            await prisma.$queryRaw`SELECT 1`;

            res.json({
            status: "UP",
            database: "UP",
            });
        } catch {
            res.status(503).json({
            status: "DOWN",
            database: "DOWN",
            });
        }
    });

    return router;
}
