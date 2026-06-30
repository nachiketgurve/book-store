const db = require("../config/db");

// Add To Cart
exports.addToCart = (req, res) => {

    const { user_id, product_id } = req.body;

    db.query(

        "SELECT * FROM cart WHERE user_id=? AND product_id=?",

        [user_id, product_id],

        (err, result) => {

            if (err)
                return res.status(500).json(err);

            if (result.length > 0) {

                db.query(

                    "UPDATE cart SET quantity=quantity+1 WHERE id=?",

                    [result[0].id],

                    (err) => {

                        if (err)
                            return res.status(500).json(err);

                        res.json({
                            success: true,
                            message: "Quantity Updated"
                        });

                    }

                );

            } else {

                db.query(

                    "INSERT INTO cart(user_id,product_id) VALUES(?,?)",

                    [user_id, product_id],

                    (err) => {

                        if (err)
                            return res.status(500).json(err);

                        res.json({
                            success: true,
                            message: "Book Added To Cart"
                        });

                    }

                );

            }

        }

    );

};