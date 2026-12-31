const express = require("express");
const User = require("../models/user");
const userAuth = require("../middlewares/auth");

const userRouter= express.Router();

//get all users
userRouter.get("/feed", userAuth, async (req,res) => {
  try {
     const users = await User.find({});
     res.send(users);
  }
  catch (err) {
    res.status(500).send("Users not found:" + err.message);
  }

});

// get user by mail Id

// app.get("/feed", async (req,res) => {
//   const userEmail = req.body.email;

//   try {
//      const users = await User.findOne({email: userEmail});
//      res.send(users);
//   }
//   catch (err) {
//     res.status(500).send("Users not found");
//   }

// });

// get user by findbyId
// app.get("/feed", async (req, res) => {
//   const userId = req.body._id;
//   try {
//      const users = await User.findById(userId);
//      res.send(users);
//   }
//   catch (err) {
//     res.status(500).send("Users not found");
//   }

// });

module.exports = userRouter;