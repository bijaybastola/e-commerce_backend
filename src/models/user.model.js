module.exports = (sequelize, DataTypes) => {
    const User = sequelize.define("users", {
        id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            primaryKey: true,
            autoIncrement: true
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false,

        },
        role: {
            type: DataTypes.ENUM("admin","customer"),
            defaultValue: "customer",
        },      
    },
    {
        timestamps: true,
                indexes: [
            {
                fields: ["email"],
            },
        ],
    }
);

    return User;
};