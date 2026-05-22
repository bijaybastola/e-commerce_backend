const { Product } = require('../models');
const asyncHandler = require("../utils/asyncHandler");

const createProduct = asyncHandler(async (req, res) => {
    const { name, price, description, stock } = req.body;

    const product = await Product.create({
        name,
        price,
        description,
        stock,
    });

    res.status(201).json({
        success: true,
        data: product
    });
});

const getProducts = asyncHandler(async (req, res) => {
    const products = await Product.findAll();

    res.status(200).json({
        success: true,
        data: products
    });
});

const getProductsById = asyncHandler(async (req, res) => {
    const { id } = req.params;

    const product = await Product.findByPk(id);

    if (!product) {
        return res.status(404).json({
            success: false,
            message: "Product not found"
        });
    }

    res.status(200).json({
        success: true,
        data: product
    });
});

const updateProduct = asyncHandler(async (req, res) => {
    const { id } = req.params;

    const product = await Product.findByPk(id);

    if (!product) {
        return res.status(404).json({
            success: false,
            message: "Product not found"
        });
    }

    await product.update(req.body);

    res.status(200).json({
        success: true,
        data: product
    });
});

const deleteProduct = asyncHandler(async (req, res) => {
    const { id } = req.params;

    const product = await Product.findByPk(id);

    if (!product) {
        return res.status(404).json({
            success: false,
            message: "Product not found"
        });
    }

    await product.destroy();

    res.status(200).json({
        success: true,
        message: "Product deleted successfully"
    });
});

module.exports = {
    createProduct,
    getProducts,
    getProductsById,
    updateProduct,
    deleteProduct,
}