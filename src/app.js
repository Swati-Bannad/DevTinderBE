const express = require("express");
const adminAuth = require("./middlewares/admin");

const app = express();


app.use("/admin", adminAuth);

app.get("/admin/getData", (req, res) => {
    //we need to check if admin is logged in or not
    res.send("Data retrieved successfully");
});

app.delete("/admin/deleteData", (req, res) => {
    //we need to check if admin is logged in or not
    res.send("Data Deleted");
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});