module.exports = (sequelize, DataTypes) => {
    const Order = sequelize.define("orders", {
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
        total: {
            type: DataTypes.DECIMAL(10,2),
            allowNull: false,
        },
        status: {
            type: DataTypes.ENUM("pending","processing","shipped","delivered","cancelled"),
            allowNull: false,
            defaultValue: "pending",
        }
    },
    {
        timestamps: true,
        indexes: [
            {
                fields: ["user_id"],
            },
            {
                fields: ["status"],
            },
        ],
    },
);
    
    return Order;
};