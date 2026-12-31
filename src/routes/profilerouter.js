const express = require("express");
const User = require("../models/user");
const userAuth = require("../middlewares/auth");
const bcrypt = require("bcrypt");
const validator = require("validator");

const profileRouter = express.Router();


profileRouter.get("/profile/view", userAuth, async(req,res) => {
  try {
    const user = req.user;
    if(!user) {
      throw new Error("Please Login to see Profile");
    }
    res.send("LoggedinUser:" + user);  
  }
  catch(err) {
    res.send("Error:" + err.message);
  }
  
});

//update an user data
profileRouter.patch("/profile/edit/:userId", userAuth, async (req, res) => {
  const userId = req.params.userId; 
  const data = req.body;
   try {
       
    const allowedUpdates = ["_id","firstName", "lastName", "age", "gender"];
    const isallowedUpdates = Object.keys(data).every((field) => 
       allowedUpdates.includes(field));

    if(!isallowedUpdates) {
      throw new Error("Update not allowed");
    }

      const user = await User.findByIdAndUpdate(userId, data, 
      {runValidators: true}
      );
       res.send("User Data Updated Successfully");
   }   catch(err) {
      res.status(500).send("Something went wrong:" + err.message);
    }
});

profileRouter.delete("/profile/delete/:userId", userAuth, async (req, res) => {
  const userId = req.params.userId;
  try {
    const user = await User.findByIdAndDelete(userId);
    if(!user){
      throw new Error("User not found!!");
    }
    res.send("user deleted Successfully:" + user);
  }
  catch(err) {
    res.status(500).send("user not found:" + err.message);
  }
});

profileRouter.patch("/profile/forgotpassword/:userId", userAuth, async (req,res) => {
  try {
  if (req.params.userId !== String(req.user._id)) {
    return res.status(403).send("You can only update your own password");
  }

  const { password } = req.body;
  const isPasswordUpdateAllowed =
    Object.keys(req.body).length === 1 &&
    Object.prototype.hasOwnProperty.call(req.body, "password");

  if (!isPasswordUpdateAllowed || typeof password !== "string") {
    return res.status(400).send("Provide only a password");
  }

  if (!validator.isStrongPassword(password)) {
    return res.status(400).send("Enter a strong password");
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.findByIdAndUpdate(
    req.user._id,
    { $set: { password: passwordHash } }
  );
  if (!user) {
    return res.status(404).send("User not found");
  }

  res.send("Password updated successfully");
  }

   catch(err){
    res.status(500).send("Error:" + err.message);
   }
    
})

module.exports = profileRouter;