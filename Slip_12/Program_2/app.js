
const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Home Page
app.get("/", (req, res) => {
    res.send(`
        <h2>User Registration</h2>
        <form action="/user" method="POST">
            Name: <input type="text" name="name"><br><br>
            Email: <input type="email" name="email"><br><br>
            Age: <input type="number" name="age"><br><br>
            <button type="submit">Create User</button>
        </form>
    `);
});

// Create User
app.post("/user", (req, res) => {
    const { name, email, age } = req.body;

    if (!name || !email || !age) {
        return res.status(400).json({
            message: "Please enter all details"
        });
    }

    res.status(201).json({
        message: "User Created Successfully",
        user: {
            name: name,
            email: email,
            age: age
        }
    });
});

// Server
app.listen(3000, () => {
    console.log("Server running on port http://localhost:3000");
});
