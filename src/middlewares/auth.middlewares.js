const jwt = require("jsonwebtoken")

async function authArtist(req,res,next){

const token = req.cookies.token
if(!token){
    return res.status(401).json({msg:"unautharized"})
}
try{
    const decoded = jwt.verify(token,process.env.JWT_SECRET)
    if(decoded.role !== "artist"){
        return res.status(403).json({msg:"you don't have access "})
    }
    req.User = decoded
    next();

}
catch(err){
    console.log(err);
    return res.status(401).json({msg:"unautharized"})
    
}

}
async function authUser(req,res,next){
    const token = req.cookies.token
    if(!token){
        res.status(401).json({msg:"Unautharized"})
    }

    try{
    const decoded = jwt.verify(token,process.env.JWT_SECRET)
    if(decoded.role!=="user" && decoded.role!=="artist" ){
        return res.status(403).json({msg:"you don't have access"})
    }
    req.user = decoded;
    next()
    }
    catch(err){
        console.log(err);
        return res.status(401).json({
            msg:"Unautharized"
        })
    }
}
module.exports = {authArtist,authUser}