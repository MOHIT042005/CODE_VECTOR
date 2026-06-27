const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const { faker } = require("@faker-js/faker");

const categories = [
  "Electronics",
  "Fashion",
  "Books",
  "Home",
  "Sports",
  "Beauty",
  "Automotive",
  "Toys"
];
async function seedDatabase() {

    const totalProducts = 200000;
    const batchSize = 2000;
    const totalBatches = totalProducts / batchSize;

    console.log("Starting Database Seeding...");

    for (let batch = 1; batch <= totalBatches; batch++) {

        const products = [];

        for (let i = 0; i < batchSize; i++) {

            const product = {

                name: faker.commerce.productName(),

                category:
                    categories[
                        Math.floor(
                            Math.random() * categories.length
                        )
                    ],

                price: parseFloat(
                    faker.commerce.price({
                        min: 100,
                        max: 100000
                    })
                ),

                createdAt: faker.date.past(),

                updatedAt: new Date()

            };

            products.push(product);

        }

        await prisma.product.createMany({

            data: products

        });

        console.log(
            `Batch ${batch}/${totalBatches} Completed`
        );

    }

}

seedDatabase()
    
    .then(async () => {
        console.log("Database Seeding Completed Successfully.");
        await prisma.$disconnect();
    })
    .catch(async (error) => {
        console.error("Error while seeding:", error);
        await prisma.$disconnect();
        process.exit(1);
    });
