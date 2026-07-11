export interface InventoryProduct {

    externalItemId: string;

    title: string;

    description?: string;

    price: number;

    stock: number;

    imageUrl?: string;

    url?: string;

    sellerExternalId: string;

    sellerName: string;

    marketplace: string;

}