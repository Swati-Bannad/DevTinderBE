const adminAuth = (req, res, next) => {
    const token= "abcd";
    const isAdmin = token === "abc";

    if(!isAdmin){
       res.status(401).send("Unauthorized");
    } else {
        next();
    }
};

module.exports = adminAuth;