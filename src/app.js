const express = require("express");
const adminAuth = require("./middlewares/admin");

const app = express();

app.use("/user",  (req,res) => {
  try{
    throw new Error("User route error");
    res.send("User route");
  }
  catch(err){
    res.status(500).send(err.message);
  }
});

app.use("/", (err,req,res,next) => {
    res.status(500).send(err.message);
});


app.listen(3000, () => {
    console.log("Server is running on port 3000");
});