const {UserModel} = require("../model/UserModel");
const {createSecretToken} = require("../util/SecretToken");
const bcrypt = require("bcryptjs");

module.exports.Signup = async (req,res)=> {
    try {
        const {username,email,password} = req.body;

        const existingUser = await UserModel.findOne({email});

        if(existingUser) {
            return res.status(409).json({
                message: "User already exists"
            });
        }

        const user = await UserModel.create({
            username,
            email,
            password
        });

        const token = createSecretToken(user._id);

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none": "lax",
            maxAge: 3*24*60*60*1000
        });

        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Internal server error"
        });
    }
};

module.exports.Login = async (req,res)=> {
    try {
        const { email, password } = req.body;
        const user = await UserModel.findOne( { email });
        if(!user) {
            return res.status(404).json({
                message: "Invalid Credentials"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if(!isMatch){
            return res.sttus(401).json({
                message: "Invalid credentials"
            });
        }

        const token = createSecretToken(user._id);
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
            maxAge: 3*24*60*60*1000
        });

        return res.status(200).json({
            success: true,
            message: "Login successful",
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });
    } catch (err){
        console.log(err);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
}

module.exports.Logout = (req,res) => {
    res.clearCookie("token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    });

    return res.status(200).json({
            success: true,
            message: "Logged out successfully",
    });
};