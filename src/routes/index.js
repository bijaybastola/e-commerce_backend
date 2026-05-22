const express = require('express');

const healthRoutes = require('./health.routes');
const userRoutes = require('./user.routes');
const productRoutes = require('./product.routes');
const cartRoutes = require('./cart.routes');
const orderRoutes = require('./order.routes');
const authRoutes = require("./auth.routes");

const router = express.Router();

router.use('/health', healthRoutes);
router.use('/users', userRoutes);
router.use('/products', productRoutes);
router.use('/cart', cartRoutes);
router.use('/orders', orderRoutes);
router.use("/auth", authRoutes);

module.exports = router;
