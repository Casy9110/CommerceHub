import { InventoryProduct } from "../../interfaces/inventory-product.interface.js";

export class FakeConnector {

    async getInventory(): Promise<InventoryProduct[]> {

        return [
            {
                externalItemId: "ML007",
                title: "Laptop Lenovo",
                description: "Laptop empresarial",
                price: 1200,
                stock: 5,
                imageUrl: "https://image.com/laptop",
                url: "https://mercadolibre.com/item/ML001",
                marketplace: "mercadolibre",
                sellerExternalId: "",
                sellerName: ""
            },
            {
                externalItemId: "ML008",
                title: "Mouse Logitech",
                description: "Mouse inalámbrico",
                price: 50,
                stock: 20,
                imageUrl: "https://image.com/mouse",
                url: "https://mercadolibre.com/item/ML002",
                marketplace: "mercadolibre",
                sellerExternalId: "",
                sellerName: ""
            },
            {
                externalItemId: "ML009",
                title: "Teclado Mecánico",
                price: 100,
                stock: 10,
                imageUrl: "https://image.com/keyboard",
                url: "https://mercadolibre.com/item/ML003",
                marketplace: "mercadolibre",
                sellerExternalId: "",
                sellerName: ""
            }
        ];
    }

}