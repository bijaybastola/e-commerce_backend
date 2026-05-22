const { CartItem } = require("../models");
const asyncHandler = require("../utils/asyncHandler");


// ADD TO CART
const addToCart = asyncHandler(async (req, res) => {
    const userId = req.user.id;
    const { productId, quantity } = req.body;

    // check if item already exists
    const existingItem = await CartItem.findOne({
        where: { userId, productId }
    });

    if (existingItem) {
        existingItem.quantity += quantity;
        await existingItem.save();

        return res.status(200).json({
            success: true,
            data: existingItem
        });
    }

    const cartItem = await CartItem.create({
        userId,
        productId,
        quantity,
    });

    res.status(201).json({
        success: true,
        data: cartItem
    });
});


// GET CART BY USER
const getCartByUser = asyncHandler(async (req, res) => {
    const userId = req.user.id;

    const cartItems = await CartItem.findAll({
        where: { userId }
    });

    res.status(200).json({
        success: true,
        data: cartItems,
    });
});


// REMOVE FROM CART
const removeFromCart = asyncHandler(async (req, res) => {
    const { id } = req.params;

    const item = await CartItem.findByPk(id);

    if (!item) {
        return res.status(404).json({
            success: false,
            message: "Cart item not found"
        });
    }

    await item.destroy();

    res.status(200).json({
        success: true,
        message: "Item removed"
    });
});


module.exports = {
  addToCart,
  getCartByUser,
  removeFromCart
};