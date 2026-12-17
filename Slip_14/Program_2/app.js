
const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));

// Home Page
app.get("/", (req, res) => {
    res.send(`
        <h2>Create Employee</h2>
        <form action="/employee" method="POST">
            ID: <input name="id"><br><br>
            Name: <input name="name"><br><br>
            Salary: <input name="salary"><br><br>
            <button type="submit">Create</button>
        </form>

        <hr>

        <h2>Update Employee</h2>
        <form action="/employee/update" method="POST">
            ID: <input name="id"><br><br>
            New Name: <input name="name"><br><br>
            New Salary: <input name="salary"><br><br>
            <button type="submit">Update</button>
        </form>
    `);
});

// Create Operation
app.post("/employee", (req, res) => {
    res.json({
        message: "Employee Created Successfully",
        employee: req.body
    });
});

// Update Operation
app.post("/employee/update", (req, res) => {
    res.json({
        message: "Employee Updated Successfully",
        employee: req.body
    });
});

// Server
app.listen(3000, () => {
    console.log("Server running on port http://localhost:3000");
});
