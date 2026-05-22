module.exports = (sequelize, DataTypes) => {
    const OrderItem = sequelize.define("order_items", {
        id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            primaryKey: true,
            autoIncrement: true,
        },
        orderId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: "order_id"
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
        price: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
        }
    },
    {
      timestamps: true,  
              indexes: [
            {
                fields: ["order_id"],
            },
            {
                fields: ["product_id"],
            },
        ],
    },
);
    
    return OrderItem;
};