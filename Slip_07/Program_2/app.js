
const express = require("express");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let users = [];

// Home Route
app.get("/", (req, res) => {
    res.send(`
        <h2>User Management System</h2>

        <form action="/users" method="POST">
            <input type="text" name="name" placeholder="User Name" required>
            <input type="number" name="age" placeholder="User Age" required>
            <button type="submit">Add User</button>
        </form>

        <br>
        <a href="/users">View All Users</a>
    `);
});

// Create User - POST
app.post("/users", (req, res) => {
    const user = req.body;
    users.push(user);

    res.send(`
        <h3>User Created Successfully!</h3>
        <p>Name: ${user.name}</p>
        <p>Age: ${user.age}</p>
        <a href="/">Go Back</a>
        <br><br>
        <a href="/users">View All Users</a>
    `);
});

// Read Users - GET
app.get("/users", (req, res) => {
    res.json(users);
});

// Start Server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
