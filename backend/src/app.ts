import express from "express";

import { FakeConnector } from "./connectors/fake/fake.connector";
import { MockMarketplaceConnector } from "./connectors/mock/mock.connector";
import { InventoryRepository } from "./repositories/inventory.repository";
import { InventoryService } from "./services/inventory.service";
import { InventoryController } from "./controllers/inventory.controller";
import { inventoryRoutes } from "./routes/inventory.routes";

const app = express();

app.use(express.json());

app.get("/", (_, res) => {
  res.json({
    message: "Commerce Hub API"
  });
});

const connector = new  MockMarketplaceConnector();//FakeConnector();

const repository = new InventoryRepository();

const service =
    new InventoryService(
        connector,
        repository
    );

const controller = new InventoryController(service);

app.use("/inventory", inventoryRoutes(controller));

export default app;