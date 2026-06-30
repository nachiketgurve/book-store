const express = require("express");
const router = express.Router();

const {
    signup,
    login
} = require("../controllers/authController");

router.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Authentication API Running"
    });
});

router.post("/signup", signup);
router.post("/login", login);

module.exports = router;