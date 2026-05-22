const { where } = require("sequelize");
const { User } = require("../models"); 
const asyncHandler = require("../utils/asyncHandler");

const createUser = asyncHandler(async (req, res) => {
        const { name, email, password} = req.body;
        //duplicate email check
        const existingUser = await User.findOne({ where : { email } });

        if(existingUser) {
            res.status(400).json({
                success:false,
                message: "Email already exists",
            })
        }

        const user = await User.create({
            name,
            email,
            password,
        });

        res.status(201).json({
            success: true,
            data: user
        });
});

const getUsers = asyncHandler( async(req, res) => {
        const users = await User.findAll({
            attributes: { exclude:  [ "password" ] }
        });

        res.status(201).json({
            success: true,
            data: users
        })
});

const getUserById = asyncHandler( async(req, res) => {
        const { id } = req.params;

        const user =  await User.findByPk(id, {
            attributes: { exclude: ["password"] }
        });

        if(!user) {
            res.status(404).json({
                success: false,
                message: "User not found"
            })
        }

        res.status(200).json({
            success: true,
            data: user
        });
}); 

module.exports = {
    createUser,
    getUsers,
    getUserById,
};