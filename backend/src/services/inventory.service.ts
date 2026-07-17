import { InventoryRepository } from "../repositories/inventory.repository.js";
import { FakeConnector } from "../connectors/fake/fake.connector.js";

export class InventoryService {
    constructor(
        private connector: FakeConnector,
        private repository: InventoryRepository
    ){}

    async sync() {

        const products =   await this.connector.getInventory();

        const savedProducts = await this.repository.saveMany(products);

        return savedProducts;

    }

    async getInventory(){

        return this.repository.findAll();

    }

    async getSellerInventory(
        sellerId:number
    ){
        return this.repository.findBySeller(
        sellerId
        );

    }

    async getHistory(
        id:number
    ){

        return this.repository.getHistory(id);

    }
}