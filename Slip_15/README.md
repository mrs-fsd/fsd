# Full Stack Development-II Practical - Slip 15

Savitribai Phule Pune University | M.Sc. Computer Science Sem-III | CS-611-MJP

## Questions from the supplied practical slip
1. Find an emp with a Salary greater than 25000 in the array (using find by id method).
2. Create Angular application that print the name of students who got 85% using filter and map method.

> This folder contains two separate program folders. Follow each program's steps from opening VS Code through checking the output.

## Before starting
- Install VS Code and Node.js (LTS).
- In VS Code, use **File → Open Folder** and open this `Slip_XX` folder.
- For AngularJS HTML programs, internet is needed to load the AngularJS CDN; use Live Server.
- For Express programs, run the install commands shown below in that program's terminal.
- For Modern Angular programs, install Angular CLI and create a fresh Angular project as described. The supplied `.ts` files are source files to copy into that project.

## Program 1: Program 1 - JavaScript Find Employee Salary Greater Than 25000

### Code file
See `Program_1/`.

### Run from the beginning in VS Code
1. Open salary.js in VS Code.
2. Open Terminal → New Terminal.
3. Run: node salary.js
4. Observe the first employee with salary greater than 25000.

### Code
```javascript
const employees = [
  { id: 1, name: "Rahul", salary: 20000 },
  { id: 2, name: "Amit", salary: 30000 },
  { id: 3, name: "Sneha", salary: 35000 },
  { id: 4, name: "Priya", salary: 22000 }
];

// find() returns the first employee matching the condition.
const result = employees.find(employee => employee.salary > 25000);

console.log("Employee with salary greater than 25000:");
console.log(result || "No matching employee found");
```

## Program 2: Program 2 - JavaScript Filter and Map Students with 85%

### Code file
See `Program_2/`.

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

## Viva quick points
- `ng-repeat`: repeats an HTML element for each item in an AngularJS collection.
- `find()`: returns the first array element that matches a condition.
- `filter()`: returns all elements that match a condition.
- `map()`: creates a new array by transforming each element.
- Express middleware: runs during the request-response cycle.
- `express.json()`: parses incoming JSON request bodies.
- `async/await`: syntax for working with Promises.
- `HttpClient`: Angular service for HTTP requests; `Observable` represents an asynchronous stream.
