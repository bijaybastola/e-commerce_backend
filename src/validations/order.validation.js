const Joi = require("joi");

const createOrderSchema = Joi.object({
  shippingAddress: Joi.string().optional(),
  paymentMethod: Joi.string()
    .valid("cod", "card", "esewa")
    .optional()
});

module.exports = {
  createOrderSchema
};