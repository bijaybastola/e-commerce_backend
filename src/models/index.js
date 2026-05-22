const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");

if (!sequelize) {
  throw new Error("Sequelize not initialized");
}

const User = require("./user.model")(sequelize, DataTypes);
const Product = require("./product.model")(sequelize, DataTypes);
const Order = require("./order.model")(sequelize, DataTypes);
const OrderItem = require("./orderItem.model")(sequelize, DataTypes);
const CartItem = require("./cartItem.model")(sequelize, DataTypes);

//User -> Order
User.hasMany(Order, { foreignKey: "userId", onDelete: "CASCADE",
onUpdate: "CASCADE" });
Order.belongsTo(User, { foreignKey: "userId", onDelete: "CASCADE",
onUpdate: "CASCADE"});

//User -> Cart
User.hasMany(CartItem, { foreignKey: "userId", onDelete: "CASCADE",
onUpdate: "CASCADE"});
CartItem.belongsTo(User, { foreignKey: "userId", onDelete: "CASCADE",
onUpdate: "CASCADE"});

//Product -> OrderItem
Product.hasMany(OrderItem, { foreignKey: "productId", onDelete: "CASCADE",
onUpdate: "CASCADE"});
OrderItem.belongsTo(Product, { foreignKey: "productId", onDelete: "CASCADE",
onUpdate: "CASCADE"});

//Product -> CartItem
Product.hasMany(CartItem, { foreignKey: "productId", onDelete: "CASCADE",
onUpdate: "CASCADE"});
CartItem.belongsTo(Product, { foreignKey: "productId", onDelete: "CASCADE",
onUpdate: "CASCADE"});

//Order -> OrderItem
Order.hasMany(OrderItem, { foreignKey: "orderId", onDelete: "CASCADE",
onUpdate: "CASCADE"});
OrderItem.belongsTo(Order, { foreignKey: "orderId", onDelete: "CASCADE",
onUpdate: "CASCADE"});

module.exports = {
    sequelize,
    User,
    Product,
    Order,
    OrderItem,
    CartItem,
};
