const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Add Product To Cart
router.post("/", (req, res) => {

    const { product_id } = req.body;

    const sql = "INSERT INTO cart(product_id, quantity) VALUES (?,1)";

    db.query(sql, [product_id], (err, result) => {

        if (err)
            return res.status(500).json(err);

        res.json({
            message: "Book Added To Cart"
        });

    });

});

// Get Cart
router.get("/", (req, res) => {

    const sql = `
    SELECT
    cart.id,
    products.book_name,
    products.price,
    products.image,
    cart.quantity

    FROM cart

    JOIN products
    ON cart.product_id=products.id
    `;

    db.query(sql, (err, result) => {

        if (err)
            return res.status(500).json(err);

        res.json(result);

    });

});



// Remove Item
router.delete("/:id", (req, res) => {

    db.query(
        "DELETE FROM cart WHERE id=?",
        [req.params.id],
        (err) => {

            if (err)
                return res.status(500).json(err);

            res.json({
                message: "Item Removed"
            });

        });

});

module.exports = router;