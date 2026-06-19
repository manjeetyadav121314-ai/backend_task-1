const mongoose = require("mongoose")
const dns = require("dns")

dns.setServers([
    "1.1.1.1",
    "8.8.8.8"
])



async function connectDB() {
    await mongoose.connect("mongodb+srv://backend:DxkSNjGmhtpkFPlx@backend.fj8glmy.mongodb.net/saveData")
    console.log("connected to DB")
}

module.exports = connectDB