const jwt = require("jsonwebtoken")

const isAuthenticate = async(req,res,next)=>{
    try {
        console.log("All cookies:", req.cookies);
         console.log("Cookie header:", req.headers.cookie);
        const token = req.cookies.token;
        console.log("token",token)
        if(!token){
            return res.status(401).json({
                message:"User Not Authenticated!",
                success:false
            })
        };

      const decode = await jwt.verify(token,process.env.SECRET_KEY) 
      if(!decode){
        return res.status(401).json({
            message:"Invalid Token",
            success:false
        })
      };
    req.id = decode.userId
    next();

    } catch (error) {
        console.log(error)
    }
}

module.exports = isAuthenticate;