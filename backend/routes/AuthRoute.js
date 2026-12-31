const router = require("express").Router();
const { Signup, Login, Logout } = require("../controllers/AuthController");

const { userVerification } = require("../middleware/AuthMiddleware");

router.post("/signup", Signup);
router.post("/login", Login);
router.post("/logout", Logout);

router.get("/user", userVerification, (req,res) => {
    res.status(200).json({
        success: true,
        user: req.user
    });
});

module.exports = router;