const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

require("./config/db");

const productRoutes = require("./routes/products");

const cartRoutes = require("./routes/cart");
const userRoutes = require("./routes/users");


app.use(cors());
app.use(express.json());

app.use(express.static("public"));
app.use("/images", express.static(path.join(__dirname, "images")));

app.use("/products", productRoutes);
app.use("/cart", cartRoutes);
app.use("/users", userRoutes)

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public/index.html"));
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server Running at http://localhost:${PORT}`);
});