const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser
} = require("../controllers/authController");

const protect =  require("../middleware/authMiddleware");

router.post("/register", registerUser);

router.post("/login", loginUser);

//Protected test route
router.get("/protected", protect, (req, res) => {
    res.status(200).json({
        message:"Authentication successful! Access granted.",
        userId: req.userId
    });
});

module.exports = router;