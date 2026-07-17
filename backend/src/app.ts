import express from "express";

import { FakeConnector } from "./connectors/fake/fake.connector.js";
import { MockMarketplaceConnector } from "./connectors/mock/mock.connector.js";
import { InventoryRepository } from "./repositories/inventory.repository.js";
import { InventoryService } from "./services/inventory.service.js";
import { InventoryController } from "./controllers/inventory.controller.js";
import { inventoryRoutes } from "./routes/inventory.routes.js";
import { requestIdMiddleware } from "./middlewares/requestId.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import { healthCheckRoutes } from "./routes/healthCheck.routes.js";

const app = express();

app.use(express.json());

app.get("/", (_, res) => {
  res.json({
    message: "Commerce Hub API"
  });
});

const connector = new  MockMarketplaceConnector();//FakeConnector();

const repository = new InventoryRepository();

const service =  new InventoryService( connector, repository);

const controller = new InventoryController(service);

app.use(requestIdMiddleware);
// app.use(errorHandler); throw new Error("Database failed");
app.use("/inventory", inventoryRoutes(controller));
app.use("/health", healthCheckRoutes());

app.use(errorHandler);

export default app;