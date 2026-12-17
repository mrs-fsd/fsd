
const express = require("express");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let products = [];

// Home Route
app.get("/", (req, res) => {
    res.send(`
        <h2>Product Management System</h2>

        <form action="/products" method="POST">
            <input type="text" name="name" placeholder="Product Name" required>
            <input type="number" name="price" placeholder="Product Price" required>
            <button type="submit">Add Product</button>
        </form>

        <br>
        <a href="/products">View All Products</a>
    `);
});

// Create Product - POST
app.post("/products", (req, res) => {
    const item = req.body;
    products.push(item);

    res.send(`
        <h3>Product created successfully!</h3>
        <p>Name: ${item.name}</p>
        <p>Price: ${item.price}</p>
        <a href="/">Go Back</a>
        <br><br>
        <a href="/products">View All Products</a>
    `);
});

// Read Products - GET
app.get("/products", (req, res) => {
    res.json(products);
});

// Start Server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
