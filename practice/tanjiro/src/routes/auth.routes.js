const express = require('express');
const userModel = require('../models/user.model');
const authRouter = express.Router();
const jwt = require('jsonwebtoken');
const crypto = require("crypto");

authRouter.post('/register', async (req, res) => {
  const { name, password, email } = req.body;

  const isUserAlreadyExists = await userModel.findOne({ email });

  if (isUserAlreadyExists) {
    return res.status(400).json({
      message: 'User with this email already exists',
    });
  }

  const hashedPassword = crypto.createHash("md5").update(password).digest("hex");

  const user = await userModel.create({ name, password: hashedPassword, email });

  const token = jwt.sign(
    {
      id: user._id,
    },
    process.env.JWT_SECRET
  );

  res.cookie('token', token);

  res.status(201).json({
    message: 'User registered successfully',
    user: user,
    token,
  });
});

/*
 /api/auth/protected
*/ 

authRouter.post('/protected', (req, res)=>{
  console.log(req.cookies);

  res.status(200).json({
    message: 'This is protected route'
  })
})


authRouter.post('/login', async (req, res) => {
  const { email, password } = req.body;

  // here, we check that if the email and password we receive are correct or not, if so, return a new token
  const user = await userModel.findOne({ email });

  if (!user) {
    return res.status(404).json({
      message: 'User not found with this email address',
    });
  }

  // const isPasswordCorrect = user.password === password;

  const isPasswordCorrect = user.password === crypto.createHash("md5").update(password).digest("hex");

  if (!isPasswordCorrect) {
    return res.status(401).json({
      message: 'Incorrect password',
    });
  }

  const token = jwt.sign(
    {
      id: user._id,
    },
    process.env.JWT_SECRET
  );

  res.cookie('token', token);

  res.status(200).json({
    message: 'User logged in successfully',
    user: user,
    token,
  });
});

module.exports = authRouter;
