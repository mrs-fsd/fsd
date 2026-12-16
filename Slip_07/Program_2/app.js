const express = require("express");
const app = express();
app.use(express.json());

let users = [];

// Create User
app.post("/users", (req, res) => {
  const item = req.body;
  users.push(item);
  res.status(201).json({ message: "User created successfully", user: item });
});

// Read all users
app.get("/users", (req, res) => {
  res.json(users);
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
