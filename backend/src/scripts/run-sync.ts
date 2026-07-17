import { InventoryService } from "../services/inventory.service.js"; 
import { InventoryRepository } from "../repositories/inventory.repository.js";
import { FakeConnector } from "../connectors/fake/fake.connector.js"; 
import { MockMarketplaceConnector } from "../connectors/mock/mock.connector.js";

async function main() {
  const repository = new InventoryRepository();

  const connector = new MockMarketplaceConnector();

  const service = new InventoryService(
    connector,
    repository
  );

  await service.sync();
}

main();