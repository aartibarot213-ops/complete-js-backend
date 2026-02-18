const mongoose = require("mongoose");

async function connectDB() {

    await mongoose.connect("mongodb+srv://yt:cXhBceBteRqFDvaJ@yt-complete-js-backend.m76t36x.mongodb.net/halley")

    console.log("Connected to DB")
}

module.exports = connectDB