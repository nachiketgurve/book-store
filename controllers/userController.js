const db = require("../config/db");

// Get All Users
const getUsers = (req, res) => {

    db.query(
        "SELECT id, fullname, email, created_at FROM users",
        (err, result) => {

            if (err)
                return res.status(500).json(err);

            res.json(result);

        }
    );

};

// Get User By ID
const getUserById = (req, res) => {

    db.query(
        "SELECT id, fullname, email, created_at FROM users WHERE id=?",
        [req.params.id],
        (err, result) => {

            if (err)
                return res.status(500).json(err);

            if (result.length === 0) {
                return res.status(404).json({
                    message: "User not found"
                });
            }

            res.json(result[0]);

        }
    );

};

// Update User
const updateUser = (req, res) => {

    const { fullname, email } = req.body;

    db.query(
        "UPDATE users SET fullname=?, email=? WHERE id=?",
        [fullname, email, req.params.id],
        (err) => {

            if (err)
                return res.status(500).json(err);

            res.json({
                message: "User Updated Successfully"
            });

        }
    );

};

// Delete User
const deleteUser = (req, res) => {

    db.query(
        "DELETE FROM users WHERE id=?",
        [req.params.id],
        (err) => {

            if (err)
                return res.status(500).json(err);

            res.json({
                message: "User Deleted Successfully"
            });

        }
    );

};

module.exports = {
    getUsers,
    getUserById,
    updateUser,
    deleteUser
};