const express = require('express');
const userModel = require('../models/user.model');
const authRouter = express.Router();
const jwt = require('jsonwebtoken');
const crypto = require("crypto");


authRouter.post('/register', async (req, res) => {
  // Registration logic here
  const { name, password, email } = req.body;

  const isUserAlreadyExists = await userModel.findOne({ email });

  if (isUserAlreadyExists) {
    return res.status(400).json({
      message: 'User Already Exist with this email address',
    });
  }

  const hashedPassword = crypto.createHash("md5").update(password).digest("hex");

  const user = await userModel.create({
    email,
    password: hashedPassword,
    name,
  });

  const token = jwt.sign(
    {
      id: user._id,
    },
    process.env.JWT_SECRET
  );

  //saving token in cookies
  res.cookie('jwt_secret', token);

  res.status(201).json({
    message: 'User registered successfully',
    user,
    token,
  });
});

authRouter.post('/login', async (req, res) => {
  const { email, password } = req.body;

  const user = await userModel.findOne({ email });

  if (!user) {
    return res.status(404).json({
      message: 'User not found with this email address',
    });
  }

//   const isPasswordMatched = user.password === password;


  const hashedPassword = crypto.createHash("md5").update(password).digest("hex");
  const isPasswordMatched = user.password === hashedPassword;

  if (!isPasswordMatched) {
    return res.status(400).json({
      message: 'Invalid password',
    });
  }

  const token = jwt.sign(
    {
      id: user._id,
    },
    process.env.JWT_SECRET
  );

  res.cookie('jwt_token', token);

  res.status(200).json({
    message: 'User logged in successfully',
    user,
    token,
  });
});

module.exports = authRouter;
