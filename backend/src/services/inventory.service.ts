import { InventoryRepository } from "../repositories/inventory.repository";
import { FakeConnector } from "../connectors/fake/fake.connector";

export class InventoryService {
    constructor(
        private connector: FakeConnector,
        private repository: InventoryRepository
    ){}

    async sync() {

        const products =
            await this.connector.getInventory();

        const savedProducts =
            await this.repository.saveMany(products);

        return savedProducts;

    }

}