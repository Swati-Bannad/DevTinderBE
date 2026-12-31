const express = require("express");
const bcrypt = require("bcrypt");
const User = require("../models/user");
const getJWT = require("../models/user");


const authRouter = express.Router();

authRouter.post("/signup", async (req,res) => {

   const {firstName, lastName, email, password} = req.body;
   const passwordHash = await bcrypt.hash(password, 10);
   const user = new User(
    {
      firstName,
      lastName,
      email,
      password: passwordHash
    }
   );

   try {
      await user.save();
      res.send("User added Successfully");
    } catch(err) {
     res.status(500).send(err.message); 
    }
    
});

authRouter.post("/login", async (req, res) => {
    
    try {
      const { email, password } = req.body;
      
      const user = await User.findOne({email: email});
        if(!user){
          throw new Error("Invalid Credential - Email");
        }
      const isPasswordValid = await user.validatePassword(password);

      if(isPasswordValid) {
        const jwttoken = user.getJWT();
        res.cookie("token", jwttoken);
        res.send("Login Successful" + user);
        
      }
      else {
        throw new Error("Invalid Credential - Password");
      }
  
    }
    catch(err) {
         res.status(500).send(err.message);
    }
});

authRouter.post("/logout", async (req,res) => {
  res.cookie("token", null, {expiresIn: new Date(Date.now())});
  res.send("Logged out successfully");
})

module.exports = authRouter;