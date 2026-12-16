const express = require("express");
const app = express();

// Built-in middleware to parse JSON and form data.
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Validation middleware.
function validateUser(req, res, next) {
  const { name, age } = req.body;

  if (typeof name !== "string" || name.trim() === "" ||
      age === undefined || !Number.isFinite(Number(age)) || Number(age) <= 0) {
    return res.status(400).json({ message: "Invalid input data" });
  }

  next();
}

app.post("/users", validateUser, (req, res) => {
  res.status(201).json({
    message: "User added successfully",
    user: { name: req.body.name.trim(), age: Number(req.body.age) }
  });
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
