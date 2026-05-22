module.exports = (sequelize, DataTypes) => {
    const CartItem = sequelize.define("cart_items", {
        id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            primaryKey: true,
            autoIncrement: true,
        },
        userId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: "user_id"
        },
        productId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: "product_id"
        },
        quantity: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                min: 1
            },
        },
    },
    {
        timestamps: true,
                indexes: [
            {
                fields: ["user_id"],
            },
            {
                fields: ["product_id"],
            },
        ],
    },
);

    return CartItem;
};