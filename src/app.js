const express = require("express");

const app = express();

// app.use("/hello", (req,res) => {
//   res.send("Hello hello  hello");
// })

app.use("/user", (req,res, next) => {
  console.log("User Route");
  // res.send("User Route");
  next();
},
(req,res, next) => {
  console.log("User Route2");
  // res.send("User Route2");
  next();
},
(req,res, next) => {
  console.log("User Route3");
  res.send("User Route3");
}
);

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});