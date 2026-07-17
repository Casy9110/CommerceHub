import { mockInventory } from "./data.js";
import { InventoryProduct } from "../../interfaces/inventory-product.interface.js";

export class MockMarketplaceConnector {

    async getInventory(): Promise<InventoryProduct[]>{

        return mockInventory;

    }

}