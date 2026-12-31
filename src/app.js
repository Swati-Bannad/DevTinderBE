const express = require("express");
const connectDB = require("./config/database");
const authRouter = require("./routes/authrouter");
const profileRouter = require("./routes/profilerouter");
const userRouter = require("./routes/userrouter");
const connectionRouter = require("./routes/connectionrequestrouter");
const cookieParser = require("cookie-parser");

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use("/", authRouter);
app.use("/", profileRouter);
app.use("/", userRouter);
app.use("/", connectionRouter);


connectDB().then( () => {
    console.log("Successfully connected to DB");
    app.listen(3000, () => {
    console.log("Server is running on port 3000");
});

}).catch( (err) => {
     console.log(err.message);
})


