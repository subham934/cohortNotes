const express = require('express');
const userModel = require('../models/user.model');
const authRouter = express.Router();

authRouter.post("/register", async(req, res)=>{
    const { name, password, email } = req.body;

    const user = await userModel.create({ name, password, email });

    res.status(201).json({
        message: "User registered successfully",
        user: user
    })

})

module.exports = authRouter;