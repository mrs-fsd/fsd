
const express = require("express");
const app = express();

// Parsing Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// User Form
app.get("/", (req, res) => {
    res.send(`
        <h2>User Registration</h2>
        <form action="/user" method="POST">
            Name: <input name="name"><br><br>
            Email: <input name="email"><br><br>
            Age: <input name="age"><br><br>
            <button type="submit">Submit</button>
        </form>
    `);
});

// Validation Middleware
function checkUser(req, res, next) {
    const { name, email, age } = req.body;

    if (!name || !email || !age || age <= 0) {
        return res.status(400).json({
            message: "Invalid User Data"
        });
    }

    next();
}

// Create User Route
app.post("/user", checkUser, (req, res) => {
    res.status(201).json({
        message: "User Created Successfully",
        user: req.body
    });
});

// Start Server
app.listen(3000, () => {
    console.log("Server running on port http://localhost:3000");
});
