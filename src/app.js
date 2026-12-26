const express = require("express");
const adminAuth = require("./middlewares/admin");
const connectDB = require("./config/database");
const app = express();
const User = require("./models/user");
const bcrypt = require("bcrypt");
app.use(express.json());

app.post("/signup", async (req,res) => {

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

//get all users
app.get("/feed", async (req,res) => {
  try {
     const users = await User.find({});
     res.send(users);
  }
  catch (err) {
    res.status(500).send("Users not found:" + err.message);
  }

});


app.post("/login", async (req, res) => {
    
    try {
      console.log(req.body);
      const { email, password } = req.body;
      
      const user = await User.findOne({email: email});
        if(!user){
          throw new Error("Invalid Credential - Email");
        }
      const isPasswordValid = await bcrypt.compare(password, user.password);

      if(isPasswordValid) {
        res.send("Login Successful");
        
      }
      else {
        throw new Error("Invalid Credential - Password");
      }
  
    }
    catch(err) {
         res.status(500).send(err.message);
    }
});

//delete an user
app.delete("/user", async (req, res) => {
  const userId = req.body._id;
  try {
    const user = await User.findByIdAndDelete(userId);
    res.send("user deleted Successfully:" + user);
  }
  catch(err) {
    res.status(500).send("user not found:" + err.message);
  }
});

//update an user data
app.patch("/user/:userId", async (req, res) => {
  const userId = req.params.userId; 
  const data = req.body;
   try {
       
    const allowedUpdates = ["_id","firstName", "lastName", "age", "gender"];
    const isallowedUpdates = Object.keys(data).every((k) => 
       allowedUpdates.includes(k));
    console.log(isallowedUpdates);

    if(!isallowedUpdates) {
      throw new Error("Update not allowed");
    }

      const user = await User.findByIdAndUpdate(userId, data, 
      {runValidators: true}
      );
       res.send("User Updated Successfully");
   }   catch(err) {
      res.status(500).send("Something went wrong:" + err.message);
    }
});

connectDB().then( () => {
    console.log("Successfully connected to DB");
    app.listen(3000, () => {
    console.log("Server is running on port 3000");
});

}).catch( (err) => {
     console.log(err.message);
})


