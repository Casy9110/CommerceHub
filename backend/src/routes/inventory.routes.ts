import { Router } from "express";
import { InventoryController } from "../controllers/inventory.controller.js";

export function inventoryRoutes(
    controller: InventoryController
){

    const router = Router();

    router.get("/", controller.getInventory);
    router.post("/sync", controller.sync);
    router.get("/seller/:id", controller.getSellerInventory);
    router.get("/:id/history", controller.getHistory);

    return router;

}