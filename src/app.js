const express = require("express");
const adminAuth = require("./middlewares/admin");
const connectDB = require("./config/database");
const app = express();
const User = require("./models/user");
app.use(express.json());

app.post("/signup", async (req,res) => {
   const user = new User(req.body);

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


//delete an user
app.delete("/user", async (req, res) => {
  const userId = req.body._id;

  try {
    const user = await User.findByIdAndDelete(userId);
    res.send("user deleted Successfully");
  }
  catch(err) {
    res.status(500).send("user not found:" + err.message);
  }
});

//update an user data
app.patch("/user", async (req, res) => {
  const userId = req.body._id; 
  const data = req.body;
   try {
       const user = await User.findByIdAndUpdate(userId, data, 
        {runValidators: true,}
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


