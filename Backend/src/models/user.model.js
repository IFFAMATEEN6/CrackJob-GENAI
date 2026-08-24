const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: [true, "Name already exists"]
    },
    email: {
        type: String,
        required: true,
        unique: [true , "Email already exists"]
    },
    password: {
        type: String,
        required: true
    }
})

const userModel = mongoose.model("user", userSchema)
module.exports = userModel