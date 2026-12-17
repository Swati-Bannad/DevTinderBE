const express = require("express");

const app = express();

// app.use("/hello", (req,res) => {
//   res.send("Hello hello  hello");
// })

app.get("/user", (req,res) => {
  res.send("Hello World");
})

app.post("/user", (req,res) => {
  res.send({firstName: "Swati", lastName: "Bannad"});
})

app.delete("/user", (req,res) => {
  res.send("Deleted suuccessfully");
})

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});