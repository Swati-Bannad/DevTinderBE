const express = require("express");
const adminAuth = require("./middlewares/admin");

const connectDB = require("./config/database");

const app = express();


connectDB().then( () => {
    console.log("Successfully connected to DB");
    app.listen(3000, () => {
    console.log("Server is running on port 3000");
});

}).catch( (err) => {
     console.log(err.message);
})


