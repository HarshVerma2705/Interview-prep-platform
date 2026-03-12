const jwt = require("jsonwebtoken");
const tokenBlackListModel = require("../models/blacklist.model");

async function authUser(req,res,next){
    try {
        const token = req.cookies.token || req.headers.authorization?.split(" ")[1];
        if(!token){
            return res.status(401).json({ message: "Unauthorized" });
        }
        const isTokenBlacklisted = await tokenBlackListModel.findOne({ token });
        if(isTokenBlacklisted){
            return res.status(401).json({ message: "Unauthorized" });
        }
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decodedToken;
        next();
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

module.exports ={authUser}