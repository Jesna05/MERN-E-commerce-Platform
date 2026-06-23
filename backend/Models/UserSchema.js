const mongoose = require("mongoose")

const details = new mongoose.Schema({
    name: { type: String },
    email: { type: String },
    password: { type: String },
    role: { type: String, },
    address: { type: String }

})

module.exports = mongoose.model("User", details)

//Schema is a structure of data which we want to store in database(type), here we are creating a schema for user details.