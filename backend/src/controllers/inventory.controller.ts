import { Request, Response } from "express";
import { InventoryService } from "../services/inventory.service";

export class InventoryController {


    constructor(
        private service: InventoryService
    ){}

    sync = async(req:Request,res:Response)=>{

        const items =
            await this.service.sync();


        res.json({
            message:"Inventory synchronized",
            items: items.length
        });

    }

}