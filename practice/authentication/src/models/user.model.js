const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: String,
    password:String,
    email:{
        type: String,
        unique: [true, "With this email, a user already exists"]
    }


})

const userModel = mongoose.model("user", userSchema)

module.exports = userModel;