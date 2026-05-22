const express = require("express");

const { createOrder, getUserOrders, getOrderById } = require("../controllers/orderController");

const verifyToken = require("../middlewares/auth.middleware");
const validate = require("../middlewares/validate.middleware");
const { createOrderSchema } = require("../validations/order.validation");

const router = express.Router();

router.post('/',verifyToken, validate(createOrderSchema), createOrder);
router.get('/user/:userId',verifyToken, getUserOrders);
router.get('/:id',verifyToken, getOrderById);

module.exports = router;
