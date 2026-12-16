# Full Stack Development-II Practical - Slip 14

Savitribai Phule Pune University | M.Sc. Computer Science Sem-III | CS-611-MJP

## Questions from the supplied practical slip
1. Create Angular application that print the name of students who got 85% using filter and map method.
2. Develop an Express.js application that defines routes for Create, Update operations on a resource (Employee).

> This folder contains two separate program folders. Follow each program's steps from opening VS Code through checking the output.

## Before starting
- Install VS Code and Node.js (LTS).
- In VS Code, use **File → Open Folder** and open this `Slip_XX` folder.
- For AngularJS HTML programs, internet is needed to load the AngularJS CDN; use Live Server.
- For Express programs, run the install commands shown below in that program's terminal.
- For Modern Angular programs, install Angular CLI and create a fresh Angular project as described. The supplied `.ts` files are source files to copy into that project.

## Program 1: Program 1 - JavaScript Filter and Map Students with 85%

### Code file
See `Program_1/`.

### Run from the beginning in VS Code
1. Open percentage.js in VS Code.
2. Open Terminal → New Terminal.
3. Run: node percentage.js
4. Observe names of students whose percentage is exactly 85.

### Code
```javascript
const students = [
  { name: "Rahul", percentage: 85 },
  { name: "Amit", percentage: 75 },
  { name: "Sneha", percentage: 85 },
  { name: "Priya", percentage: 90 }
];

const result = students
  .filter(student => student.percentage === 85)
  .map(student => student.name);

console.log("Students who got 85%:");
console.log(result);
```

## Program 2: Program 2 - Express Employee Create and Update

### Code file
See `Program_2/`.

### Run from the beginning in VS Code
1. Open this program folder in VS Code terminal.
2. Run: npm init -y
3. Run: npm install express
4. Save code as employees.js.
5. Run: node employees.js
6. POST http://localhost:3000/employees with JSON {"id":1,"name":"Rahul","salary":25000}.
7. PUT http://localhost:3000/employees/1 with JSON {"salary":35000}.
8. Observe updated employee in response.

### Code
```javascript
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
```

### API test examples
- Install the Thunder Client extension in VS Code.
- Use the method, URL and JSON body stated in the run steps.
- Keep the terminal running while testing. Press `Ctrl+C` to stop the server.

## Viva quick points
- `ng-repeat`: repeats an HTML element for each item in an AngularJS collection.
- `find()`: returns the first array element that matches a condition.
- `filter()`: returns all elements that match a condition.
- `map()`: creates a new array by transforming each element.
- Express middleware: runs during the request-response cycle.
- `express.json()`: parses incoming JSON request bodies.
- `async/await`: syntax for working with Promises.
- `HttpClient`: Angular service for HTTP requests; `Observable` represents an asynchronous stream.
