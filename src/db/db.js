const mongoose = require("mongoose");

async function connectDB() {

    await mongoose.connect("mongodb://localhost:27017/halley")

    console.log("Connected to DB")
}

module.exports = connectDB