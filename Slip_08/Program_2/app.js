
const express = require("express");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let employees = [];

// Home Page
app.get("/", (req, res) => {
    res.send(`
        <h2>Employee Management System</h2>

        <h3>Create Employee</h3>

        <form action="/employees" method="POST">
            <input name="name" placeholder="Employee Name" required>
            <input name="salary" type="number" placeholder="Salary" required>
            <button type="submit">Create Employee</button>
        </form>

        <h3>Update Employee</h3>

        <form action="/update" method="POST">
            <input name="id" type="number" placeholder="Employee ID" required>
            <input name="name" placeholder="New Name" required>
            <input name="salary" type="number" placeholder="New Salary" required>
            <button type="submit">Update Employee</button>
        </form>

        <br>
        <a href="/employees">View All Employees</a>
    `);
});

// CREATE Employee - POST
app.post("/employees", (req, res) => {
    const employee = {
        id: employees.length + 1,
        name: req.body.name,
        salary: Number(req.body.salary)
    };

    employees.push(employee);

    res.send(`
        <h3>Employee Created Successfully!</h3>
        <p>ID: ${employee.id}</p>
        <p>Name: ${employee.name}</p>
        <p>Salary: ${employee.salary}</p>
        <a href="/">Go Back</a>
    `);
});

// UPDATE Employee - PUT
app.put("/employees/:id", (req, res) => {
    const id = Number(req.params.id);

    const employee = employees.find(e => e.id === id);

    if (!employee) {
        return res.status(404).send("Employee Not Found");
    }

    employee.name = req.body.name;
    employee.salary = Number(req.body.salary);

    res.json({
        message: "Employee Updated Successfully",
        employee: employee
    });
});

// Browser Form मधून PUT request पाठवण्यासाठी
app.post("/update", (req, res) => {
    const id = Number(req.body.id);

    const employee = employees.find(e => e.id === id);

    if (!employee) {
        return res.status(404).send("Employee Not Found");
    }

    employee.name = req.body.name;
    employee.salary = Number(req.body.salary);

    res.send(`
        <h3>Employee Updated Successfully!</h3>
        <p>ID: ${employee.id}</p>
        <p>New Name: ${employee.name}</p>
        <p>New Salary: ${employee.salary}</p>
        <a href="/">Go Back</a>
        <br><br>
        <a href="/employees">View Employees</a>
    `);
});

// READ Employees
app.get("/employees", (req, res) => {
    res.json(employees);
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
