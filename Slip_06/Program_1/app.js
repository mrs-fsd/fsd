const express = require("express");
const app = express();
app.use(express.json());

let products = [];

// Create Product
app.post("/products", (req, res) => {
  const item = req.body;
  products.push(item);
  res.status(201).json({ message: "Product created successfully", product: item });
});

// Read all products
app.get("/products", (req, res) => {
  res.json(products);
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
