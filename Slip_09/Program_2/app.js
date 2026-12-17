
const express = require("express");
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Home page with HTML Form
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

// POST Route with Validation
app.post("/user", (req, res) => {
    const { name, age } = req.body;

    if (!name || !age || age <= 0) {
        return res.json({
            message: "Invalid Input Data"
        });
    }

    res.json({
        message: "User Created Successfully",
        name: name,
        age: age
    });
});

// Start Server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
