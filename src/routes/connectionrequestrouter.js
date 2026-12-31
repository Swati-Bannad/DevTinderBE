const express = require("express");
const userAuth = require("../middlewares/auth");

const connectionRouter = express.Router()

connectionRouter.post("/sendrequest", userAuth, (req, res) => {
  try {
     const user = req.user;
     res.send(user.firstName + " " + "sent connection request");
  }
  catch(err) {
    res.status(400).send("Error:" + err.message);
  }
});

module.exports = connectionRouter;