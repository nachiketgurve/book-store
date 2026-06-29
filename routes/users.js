const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Get All Users
router.get("/", (req, res) => {

    db.query("SELECT * FROM users", (err, result) => {

        if (err)
            return res.status(500).json(err);

        res.json(result);

    });

});

// Add User
router.post("/", (req, res) => {

    const { name, email } = req.body;

    db.query(
        "INSERT INTO users(name,email) VALUES(?,?)",
        [name, email],
        (err, result) => {

            if (err)
                return res.status(500).json(err);

            res.json({
                message: "User Added Successfully"
            });

        }
    );

});

module.exports = router;