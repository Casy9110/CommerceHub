import { mockInventory } from "./data";
import { InventoryProduct } from "../../interfaces/inventory-product.interface";

export class MockMarketplaceConnector {

    async getInventory(): Promise<InventoryProduct[]>{

        console.log(
          "Mock inventory sync started"
        );

        return mockInventory;

    }

}