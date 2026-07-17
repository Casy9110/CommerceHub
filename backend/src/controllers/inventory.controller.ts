import { Request, Response } from "express";
import { InventoryService } from "../services/inventory.service.js";
import { Result } from '../generated/prisma/internal/prismaNamespace.js';
import { logger } from "../config/logger.js";

export class InventoryController {


    constructor(
        private service: InventoryService
    ){}

    sync = async(req:Request,res:Response)=>{

        logger.info({
            requestId: req.requestId,
            event: "inventory.sync.started",  });

        const items =  await this.service.sync();

        logger.info({
            event: "inventory.sync.completed",
            products: items.length,
            //duration,
        });

        res.json({
            message:"Inventory synchronized",
            items: items.length
        });

    }

    getInventory = async(req: Request,res: Response)=>{

        const result = await this.service.getInventory();

        res.json(result);

    }

   getSellerInventory = async (req: Request, res: Response) => {
        const sellerId = Number(req.params.id);

        const result = await this.service.getSellerInventory(sellerId);
        res.json(result);
    }

    getHistory = async (req: Request, res: Response) => {
        const id = Number(req.params.id);

        const result = await this.service.getHistory(id);
        res.json(result);
    }
}