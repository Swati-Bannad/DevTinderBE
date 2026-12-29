const jwt = require("jsonwebtoken");
const User = require("../models/user");

const userAuth = async (req, res, next) => {
    try {
        const {token} = req.cookies;  
    if(!token) {
      throw new Error("Invalid token");
    }
    const decodedMessage = jwt.verify(token, "DevTinderBE@2027");
    const {id} = decodedMessage;

    const user = await User.findById(id);
    if(!user){
      throw new Error("user doesnot exist");
    } else {
        req.user = user;
        next();
    }
    }
    catch(err) {
        res.status(400).send("Error:" + err.message);
    }
}

module.exports = userAuth;