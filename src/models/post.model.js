const mongoose = require("mongoose")

const postSchema = new mongoose.Schema({
    fullName: String,
    mobileNumber: Number,
    Email: String,
    PINcode: Number,
    City: String,
    District: String,
    State: String,
    Country: String
})

const postModel = mongoose.model("post", postSchema)

module.exports = postModel