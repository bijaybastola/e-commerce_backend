const express = require("express");

const { addToCart, getCartByUser, removeFromCart } = require("../controllers/cartController");

const verifyToken = require("../middlewares/auth.middleware");
const validate = require("../middlewares/validate.middleware");
const { addToCartSchema } = require("../validations/cart.validation");

const router = express.Router();

router.post('/',verifyToken, validate(addToCartSchema), addToCart);
router.get('/:userId',verifyToken, getCartByUser);
router.delete('/:id',verifyToken, removeFromCart);

module.exports = router;
