
const express = require("express");
const app = express();

// Middleware for parsing data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// HTML Form
app.get("/", (req, res) => {
    res.send(`
        <h2>User Registration</h2>

        <form action="/user" method="POST">
            Name: <input type="text" name="name"><br><br>
            Age: <input type="number" name="age"><br><br>
            <button type="submit">Submit</button>
        </form>
    `);
});

// Validation Middleware
function validate(req, res, next) {
    const { name, age } = req.body;

    if (!name || !age || Number(age) <= 0) {
        return res.status(400).json({
            message: "Invalid Input Data"
        });
    }

    next();
}

// POST Route
app.post("/user", validate, (req, res) => {
    res.status(200).json({
        message: "User Added Successfully",
        data: req.body
    });
});

// Start Server
app.listen(3000, () => {
    console.log("Server running on port http://localhost:3000");
});
