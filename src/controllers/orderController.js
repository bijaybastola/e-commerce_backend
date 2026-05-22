const { CartItem, Order, Product, OrderItem, sequelize } = require('../models');
const asyncHandler = require('../utils/asyncHandler');

const createOrder = asyncHandler(async (req, res) => {
  const t = await sequelize.transaction();
  const userId = req.user.id;

  // 1. Get cart items
  const cartItems = await CartItem.findAll({
    where: { userId },
    transaction: t
  });

  if (cartItems.length === 0) {
    await t.rollback();
    return res.status(400).json({
      success: false,
      message: "Cart is empty"
    });
  }

  // 2. Calculate total
  let total = 0;

  for (let item of cartItems) {
    const product = await Product.findByPk(item.productId, {
      transaction: t
    });

    if (!product) {
      throw new Error(`Product not found: ${item.productId}`);
    }

    // CHECK STOCK
    if (product.stock < item.quantity) {
      throw new Error(`Insufficient stock for product ${product.name}`);
    }

    // REDUCE STOCK
    product.stock -= item.quantity;
    await product.save({ transaction: t });

    total += product.price * item.quantity;
  }

  // 3. Create order
  const order = await Order.create({
    userId,
    total,
    status: "pending"
  }, { transaction: t });

  // 4. Create order items
  for (let item of cartItems) {
    const product = await Product.findByPk(item.productId, {
      transaction: t
    });

    await OrderItem.create({
      orderId: order.id,
      productId: product.id,
      quantity: item.quantity,
      price: product.price
    }, { transaction: t });
  }

  // 5. Clear cart
  await CartItem.destroy({
    where: { userId },
    transaction: t
  });

  await t.commit();

  res.status(201).json({
    success: true,
    data: order
  });
});

const getUserOrders = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  const orders = await Order.findAll({
    where: { userId }
  });

  res.status(200).json({
    success: true,
    data: orders
  });
});

const getOrderById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  const order = await Order.findOne({
    where: {
      id,
      userId   // ensure user can only see own order
    },
    include: [
      {
        model: OrderItem,
        include: [
          {
            model: Product
          }
        ]
      }
    ]
  });

  if (!order) {
    return res.status(404).json({
      success: false,
      message: "Order not found"
    });
  }

  res.status(200).json({
    success: true,
    data: order
  });
});

module.exports = {
  createOrder,
  getUserOrders,
  getOrderById
};  