const express = require("express");

const app = express();

// app.use("/hello", (req,res) => {
//   res.send("Hello hello  hello");
// })

app.use("/user", (req,res) => {
  console.log(req.query);
  res.send("Query item is : " + req.query.userId + ", Name is : " + req.query.name);
});

// app.use("/user/:id", (req, res) => {
//   console.log(req.params);
//   res.send("User ID is " + req.params.id);
// })

// app.post("/user", (req,res) => {
//   res.send({firstName: "Swati", lastName: "Bannad"});
// })

// app.delete("/user", (req,res) => {
//   res.send("Deleted suuccessfully");
// })

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});