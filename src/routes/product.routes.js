const express = require("express");

const { createProduct, getProducts, getProductsById, updateProduct, deleteProduct} = require("../controllers/productController");

const validate = require("../middlewares/validate.middleware");
const { createProductSchema } = require("../validations/product.validation");

const router = express.Router();

router.post('/', validate(createProductSchema), createProduct);
router.get('/', getProducts);
router.get('/:id', getProductsById);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);

module.exports = router;
