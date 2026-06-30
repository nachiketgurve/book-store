const express = require("express");
const router = express.Router();
const db = require("../config/db");

// ===============================
// GET ALL BOOKS
// GET /products
// ===============================
router.get("/", (req, res) => {

    const search = req.query.search;

    let sql = "SELECT * FROM products";
    let values = [];

    if (search) {
        sql += " WHERE book_name LIKE ?";
        values.push(`%${search}%`);
    }

    db.query(sql, values, (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        res.json({
            success: true,
            books: result
        });

    });

});

// ===============================
// GET SINGLE BOOK
// GET /products/:id
// ===============================
router.get("/:id", (req, res) => {

    db.query(
        "SELECT * FROM products WHERE id=?",
        [req.params.id],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: err.message
                });
            }

            if (result.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Book not found"
                });
            }

            res.json({
                success: true,
                book: result[0]
            });

        }
    );

});

module.exports = router;