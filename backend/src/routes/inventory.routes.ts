import { Router } from "express";
import { InventoryController } from "../controllers/inventory.controller";

export function inventoryRoutes(
    controller: InventoryController
){

    const router = Router();

    router.post(
        "/test2",
        controller.sync
    );

    return router;

}