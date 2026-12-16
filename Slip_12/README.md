# Full Stack Development-II Practical - Slip 12

Savitribai Phule Pune University | M.Sc. Computer Science Sem-III | CS-611-MJP

## Questions from the supplied practical slip
1. Write an AngularJS script to print details of Employee (employee name, employee Id, Pin code, address etc.) in tabular form using ng-repeat.
2. Develop an Express.js application that defines routes for Create operations on a resource (User).

> This folder contains two separate program folders. Follow each program's steps from opening VS Code through checking the output.

## Before starting
- Install VS Code and Node.js (LTS).
- In VS Code, use **File → Open Folder** and open this `Slip_XX` folder.
- For AngularJS HTML programs, internet is needed to load the AngularJS CDN; use Live Server.
- For Express programs, run the install commands shown below in that program's terminal.
- For Modern Angular programs, install Angular CLI and create a fresh Angular project as described. The supplied `.ts` files are source files to copy into that project.

## Program 1: Program 1 - AngularJS Employee Details

### Code file
See `Program_1/`.

### Run from the beginning in VS Code
1. Open the program folder in VS Code.
2. Open employee.html and save the code.
3. Install Live Server extension if needed.
4. Right-click employee.html → Open with Live Server.
5. Observe employee name, ID, PIN code and address in the table.

### Code
```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Employee Details using ng-repeat</title>
  <script src="https://ajax.googleapis.com/ajax/libs/angularjs/1.8.2/angular.min.js"></script>
</head>
<body ng-app="myApp">
  <div ng-controller="myCtrl">
    <h2>Employee Details</h2>
    <table border="1" cellpadding="8">
      <tr><th>Employee Name</th><th>Employee ID</th><th>PIN Code</th><th>Address</th></tr>
      <tr ng-repeat="employee in employees">
        <td>{{employee.name}}</td><td>{{employee.id}}</td><td>{{employee.pin}}</td><td>{{employee.address}}</td>
      </tr>
    </table>
  </div>
  <script>
    const app = angular.module("myApp", []);
    app.controller("myCtrl", function($scope) {
      $scope.employees = [
        { name: "Rahul", id: 101, pin: "411001", address: "Pune" },
        { name: "Amit", id: 102, pin: "400001", address: "Mumbai" },
        { name: "Sneha", id: 103, pin: "422001", address: "Nashik" }
      ];
    });
  </script>
</body>
</html>
```

## Program 2: Program 2 - Express Create User

### Code file
See `Program_2/`.

### Run from the beginning in VS Code
1. Open this program folder in VS Code terminal.
2. Run: npm init -y
3. Run: npm install express
4. Save code as users.js.
5. Run: node users.js
6. Thunder Client POST http://localhost:3000/users with JSON {"id":1,"name":"Rahul","email":"rahul@example.com"}.
7. Observe the success response.

### Code
```javascript
const express = require("express");
const app = express();
app.use(express.json());

let users = [];

// Create User
app.post("/users", (req, res) => {
  const item = req.body;
  users.push(item);
  res.status(201).json({ message: "User created successfully", user: item });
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
