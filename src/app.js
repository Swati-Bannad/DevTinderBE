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
    
})

connectDB().then( () => {
    console.log("Successfully connected to DB");
    app.listen(3000, () => {
    console.log("Server is running on port 3000");
});

}).catch( (err) => {
     console.log(err.message);
})


