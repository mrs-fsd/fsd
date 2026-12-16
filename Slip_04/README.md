# Full Stack Development-II Practical - Slip 4

Savitribai Phule Pune University | M.Sc. Computer Science Sem-III | CS-611-MJP

## Questions from the supplied practical slip
1. Fetch the details using ng-repeat in AngularJS.
2. Express.js application to include middleware for parsing request bodies (e.g., JSON, form data) and validating input data.

> This folder contains two separate program folders. Follow each program's steps from opening VS Code through checking the output.

## Before starting
- Install VS Code and Node.js (LTS).
- In VS Code, use **File → Open Folder** and open this `Slip_XX` folder.
- For AngularJS HTML programs, internet is needed to load the AngularJS CDN; use Live Server.
- For Express programs, run the install commands shown below in that program's terminal.
- For Modern Angular programs, install Angular CLI and create a fresh Angular project as described. The supplied `.ts` files are source files to copy into that project.

## Program 1: Program 1 - AngularJS Fetch Details using ng-repeat

### Code file
See `Program_1/`.

### Run from the beginning in VS Code
1. Open the program folder in VS Code.
2. Open details.html and save the supplied code.
3. Install Live Server extension if needed.
4. Right-click details.html → Open with Live Server.
5. Observe the employee details table. The slip does not specify which entity's details; this is an illustrative employee example.

### Code
```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Fetch Details using ng-repeat</title>
  <script src="https://ajax.googleapis.com/ajax/libs/angularjs/1.8.2/angular.min.js"></script>
</head>
<body ng-app="myApp">
  <div ng-controller="myCtrl">
    <h2>Details using ng-repeat (Employee Example)</h2>
    <table border="1" cellpadding="8">
      <tr><th>ID</th><th>Name</th><th>Salary</th></tr>
      <tr ng-repeat="employee in employees">
        <td>{{employee.id}}</td><td>{{employee.name}}</td><td>{{employee.salary}}</td>
      </tr>
    </table>
  </div>
  <script>
    const app = angular.module("myApp", []);
    app.controller("myCtrl", function($scope) {
      $scope.employees = [
        { id: 1, name: "Rahul", salary: 25000 },
        { id: 2, name: "Amit", salary: 30000 },
        { id: 3, name: "Sneha", salary: 35000 }
      ];
    });
  </script>
</body>
</html>
```

## Program 2: Program 2 - Express Middleware and Validation

### Code file
See `Program_2/`.

### Run from the beginning in VS Code
1. Open this program folder in VS Code terminal.
2. Run: npm init -y
3. Run: npm install express
4. Save the code as middleware.js.
5. Run: node middleware.js
6. Install Thunder Client in VS Code. Create a POST request to http://localhost:3000/users.
7. Choose Body → JSON and send: {"name":"Rahul","age":22}.
8. A valid request returns HTTP 201 JSON. Send {"name":"","age":-1} to see HTTP 400 validation error.

### Code
```javascript
const express = require("express");
const app = express();

// Built-in middleware to parse JSON and form data.
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Validation middleware.
function validateUser(req, res, next) {
  const { name, age } = req.body;

  if (typeof name !== "string" || name.trim() === "" ||
      age === undefined || !Number.isFinite(Number(age)) || Number(age) <= 0) {
    return res.status(400).json({ message: "Invalid input data" });
  }

  next();
}

app.post("/users", validateUser, (req, res) => {
  res.status(201).json({
    message: "User added successfully",
    user: { name: req.body.name.trim(), age: Number(req.body.age) }
  });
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
