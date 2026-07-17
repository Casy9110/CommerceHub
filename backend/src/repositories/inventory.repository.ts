import { prisma } from "../database/prisma.js";
import { InventoryProduct } from "../interfaces/inventory-product.interface.js";


export class InventoryRepository {

    async save(product: InventoryProduct) {


        const marketplace = await prisma.marketplace.upsert({

            where: {
                code: product.marketplace
            },

            update: {},

            create: {
                name: product.marketplace,
                code: product.marketplace
            }

        });



        const seller = await prisma.seller.upsert({

            where: {

                marketplaceId_externalId: {

                    marketplaceId: marketplace.id,

                    externalId: product.sellerExternalId

                }

            },

            update: {

                name: product.sellerName

            },

            create: {

                marketplaceId: marketplace.id,

                externalId: product.sellerExternalId,

                name: product.sellerName

            }

        });


        const dbProduct = await prisma.product.upsert({

            where: {
                externalId: product.externalItemId
            },

            update: {

                title: product.title,

                description: product.description,

                imageUrl: product.imageUrl

            },

            create: {

                externalId: product.externalItemId,

                title: product.title,

                description: product.description,

                imageUrl: product.imageUrl

            }

        });


        const inventoryItem = await prisma.inventoryItem.upsert({

            where: {

                sellerId_externalItemId: {

                    sellerId: seller.id,

                    externalItemId: product.externalItemId

                }

            },


            update: {

                price: product.price,

                stock: product.stock,

                url: product.url,

                lastSync: new Date()

            },


            create: {

                sellerId: seller.id,

                productId: dbProduct.id,

                externalItemId: product.externalItemId,

                price: product.price,

                stock: product.stock,

                url: product.url,

                lastSync: new Date()

            }

        });



        await prisma.inventorySnapshot.create({

            data: {

                inventoryItemId: inventoryItem.id,

                price: product.price,

                stock: product.stock

            }

        });



        return inventoryItem;

    }

    async saveMany(products: InventoryProduct[]) {

        const results = [];

        for (const product of products) {

            const saved = await this.save(product);

            results.push(saved);

        }

        return results;

    }

    async findByExternalId(
        sellerId:number,
        externalItemId:string
    ) {

        return prisma.inventoryItem.findUnique({

            where: {

                sellerId_externalItemId: {

                    sellerId,

                    externalItemId

                }

            }

        });

    }

    async findAll(){

        return prisma.inventoryItem.findMany({

        include:{
            product:true,
            seller:true
        }

        });

    }

    async findBySeller(
        sellerId:number
        ){

        return prisma.inventoryItem.findMany({

        where:{
        sellerId
        },

        include:{
        product:true
        }

        });

    }

    async getHistory(
        inventoryItemId:number
        ){

        return prisma.inventorySnapshot.findMany({

        where:{
        inventoryItemId
        },

        orderBy:{
        capturedAt:"asc"
        }

        });

    }

}