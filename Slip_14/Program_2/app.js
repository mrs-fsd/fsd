const express = require("express");
const app = express();
app.use(express.json());

let employees = [];

// Create Employee
app.post("/employees", (req, res) => {
  const item = req.body;
  employees.push(item);
  res.status(201).json({ message: "Employee created successfully", employee: item });
});

// Update Employee by id
app.put("/employees/:id", (req, res) => {
  const id = Number(req.params.id);
  const item = employees.find(record => Number(record.id) === id);
  if (!item) return res.status(404).json({ message: "Employee not found" });
  Object.assign(item, req.body);
  res.json({ message: "Employee updated successfully", employee: item });
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
