const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const getProducts = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 20;
    const cursor = req.query.cursor
      ? parseInt(req.query.cursor)
      : undefined;

    const category = req.query.category;

    const where = {};

    if (category) {
      where.category = category;
    }

    const products = await prisma.product.findMany({
      take: limit,
      skip: cursor ? 1 : 0,
      cursor: cursor ? { id: cursor } : undefined,
      where,
      orderBy: {
        id: "desc"
      }
    });

    const nextCursor =
      products.length > 0
        ? products[products.length - 1].id
        : null;

    res.status(200).json({
      success: true,
      count: products.length,
      nextCursor,
      hasMore: products.length === limit,
      products
    });

  } catch (error) {
    console.error("Error fetching products:", error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error"
    });
  }
};

module.exports = {
  getProducts
};