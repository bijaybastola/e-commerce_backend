module.exports = (sequelize, DataTypes) => {
    const Product = sequelize.define("products", {
        id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            primaryKey: true,
            autoIncrement: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        price: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
        },
        stock: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                min: 0,
            },
        },
        description: {
            type: DataTypes.TEXT,
        } 
    },
    {
        timestamps: true,
    });
    
    return Product;
};