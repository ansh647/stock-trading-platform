const jwt = require("jsonwebtoken");

module.exports.userVerification = (req,res,next) => {
    const token = req.cookies.token;

    if(!token) {
        return res.status(401).json ({
            message: "No token provided. Please login"
        });
    }

    jwt.verify(token,process.env.TOKEN_KEY, (err, decoded)=> {
        if(err) {
            return res.status(401).json({
                message: "Invalid or expired token"
            });
        }

        req.user = decoded;
        next();
    })
}