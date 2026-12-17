
const express = require("express");
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Home Page
app.get("/", (req, res) => {
    res.send(`
        <h2>Employee Registration</h2>
        <form action="/employee" method="POST">
            Name: <input type="text" name="name"><br><br>
            Age: <input type="number" name="age"><br><br>
            <button type="submit">Submit</button>
        </form>
    `);
});

// Validation Middleware
function validate(req, res, next) {
    const { name, age } = req.body;

    if (!name || !age || age <= 0) {
        return res.status(400).json({
            message: "Invalid Input Data"
        });
    }

    next();
}

// POST Route
app.post("/employee", validate, (req, res) => {
    res.status(200).json({
        message: "Employee Added Successfully",
        data: req.body
    });
});

// Server
app.listen(3000, () => {
    console.log("Server running on port http://localhost:3000");
});
