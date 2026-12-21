const mongoose = require("mongoose");

const connectDB = async () => {
   await mongoose.connect("mongodb+srv://swatibannad_db_user:BWNd2faT44nueKq7@cluster0.ylt7l75.mongodb.net/DevTinderBE");
}

module.exports = connectDB;