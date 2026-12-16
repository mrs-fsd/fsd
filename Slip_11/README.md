# Full Stack Development-II Practical - Slip 11

Savitribai Phule Pune University | M.Sc. Computer Science Sem-III | CS-611-MJP

## Questions from the supplied practical slip
1. Develop an Express.js application that defines routes for Create operations on a resource (Movie).
2. Create Angular application that print the name of students who play basketball using filter and map method.

> This folder contains two separate program folders. Follow each program's steps from opening VS Code through checking the output.

## Before starting
- Install VS Code and Node.js (LTS).
- In VS Code, use **File → Open Folder** and open this `Slip_XX` folder.
- For AngularJS HTML programs, internet is needed to load the AngularJS CDN; use Live Server.
- For Express programs, run the install commands shown below in that program's terminal.
- For Modern Angular programs, install Angular CLI and create a fresh Angular project as described. The supplied `.ts` files are source files to copy into that project.

## Program 1: Program 1 - Express Create Movie

### Code file
See `Program_1/`.

### Run from the beginning in VS Code
1. Open this program folder in VS Code terminal.
2. Run: npm init -y
3. Run: npm install express
4. Save code as movies.js.
5. Run: node movies.js
6. Thunder Client POST http://localhost:3000/movies with JSON {"id":1,"name":"Example Movie","year":2024}.
7. Check the JSON success response.

### Code
```javascript
const express = require("express");
const app = express();
app.use(express.json());

let movies = [];

// Create Movie
app.post("/movies", (req, res) => {
  const item = req.body;
  movies.push(item);
  res.status(201).json({ message: "Movie created successfully", movie: item });
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
```

### API test examples
- Install the Thunder Client extension in VS Code.
- Use the method, URL and JSON body stated in the run steps.
- Keep the terminal running while testing. Press `Ctrl+C` to stop the server.

## Program 2: Program 2 - JavaScript Filter and Map Basketball Students

### Code file
See `Program_2/`.

### Run from the beginning in VS Code
1. Open basketball.js in VS Code.
2. Open Terminal → New Terminal.
3. Run: node basketball.js
4. Observe names of students who play Basketball.

### Code
```javascript
const students = [
  { name: "Rahul", game: "Basketball" },
  { name: "Amit", game: "Cricket" },
  { name: "Sneha", game: "Basketball" },
  { name: "Priya", game: "Football" }
];

const result = students
  .filter(student => student.game === "Basketball")
  .map(student => student.name);

console.log("Students who play basketball:");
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
