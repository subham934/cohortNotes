const express = require('express');
const userModel = require('../models/user.model.js');
const authRouter = express.Router();
const jwt = require('jsonwebtoken');

authRouter.post('/register', async (req, res) => {
  const { name, email, password } = req.body;

  const isUserAlreadyExist = await userModel.findOne({ email });

  if (isUserAlreadyExist) {
    return res.status(400).json({
      message: 'User Already Exist with this email address',
    });
  }

  const user = await userModel.create({ name, email, password });


  const token = jwt.sign({
    id: user._id,
    email: user.email
  }, process.env.JWT_SECRET)

  //saving token in cookie
  res.cookie("jwt_token", token)

  res.status(201).json({
    message: 'User registered successfully',
    user: user,
    token,
  });
});

module.exports = authRouter;
