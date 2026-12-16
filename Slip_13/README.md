# Full Stack Development-II Practical - Slip 13

Savitribai Phule Pune University | M.Sc. Computer Science Sem-III | CS-611-MJP

## Questions from the supplied practical slip
1. Extend the previous Express.js application to include middleware for parsing request bodies (e.g., JSON, form data) and validating input data. Send appropriate JSON responses for success and error cases.
2. Create a simple Angular component that takes input data and displays it.

> This folder contains two separate program folders. Follow each program's steps from opening VS Code through checking the output.

## Before starting
- Install VS Code and Node.js (LTS).
- In VS Code, use **File → Open Folder** and open this `Slip_XX` folder.
- For AngularJS HTML programs, internet is needed to load the AngularJS CDN; use Live Server.
- For Express programs, run the install commands shown below in that program's terminal.
- For Modern Angular programs, install Angular CLI and create a fresh Angular project as described. The supplied `.ts` files are source files to copy into that project.

## Program 1: Program 1 - Express Middleware and Validation

### Code file
See `Program_1/`.

### Run from the beginning in VS Code
1. Open this program folder in VS Code terminal.
2. Run: npm init -y
3. Run: npm install express
4. Save code as middleware.js.
5. Run: node middleware.js
6. Thunder Client POST http://localhost:3000/users with JSON {"name":"Rahul","age":22}.
7. Check success response; test invalid name or age for error response.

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


### Parent component code (app.component.ts)

Copy this file to `src/app/app.component.ts` in the Angular CLI project:

```typescript
import { Component } from '@angular/core';
import { StudentComponent } from './student.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentComponent],
  template: `
    <h1>Parent Component</h1>
    <app-student [name]="'Rahul'" [age]="22"></app-student>
  `
})
export class AppComponent {}
```

## Program 2: Program 2 - Angular Component Input and Display

### Code file
See `Program_2/`.

### Run from the beginning in VS Code
1. Install Angular CLI: npm install -g @angular/cli
2. Create project: ng new input-demo (choose CSS; routing can be No).
3. Run: cd input-demo
4. Copy Program_1/student.component.ts into src/app/student.component.ts.
5. Replace src/app/app.component.ts with supplied parent component code.
6. Run: ng serve --open
7. Browser opens at http://localhost:4200 and displays input values.

### Code
```typescript
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-student',
  standalone: true,
  template: `
    <h2>Student Details</h2>
    <p>Name: {{ name }}</p>
    <p>Age: {{ age }}</p>
  `
})
export class StudentComponent {
  @Input() name = '';
  @Input() age = 0;
}
```

### Important Angular note
- These are standalone Angular component source files.
- Copy them into a fresh Angular CLI project at the paths specified above.
- For HttpClient, replace `src/app/app.config.ts` with the included `app.config.ts`.
- For the Input example, create `src/app/student.component.ts` from the included child component file.

## Viva quick points
- `ng-repeat`: repeats an HTML element for each item in an AngularJS collection.
- `find()`: returns the first array element that matches a condition.
- `filter()`: returns all elements that match a condition.
- `map()`: creates a new array by transforming each element.
- Express middleware: runs during the request-response cycle.
- `express.json()`: parses incoming JSON request bodies.
- `async/await`: syntax for working with Promises.
- `HttpClient`: Angular service for HTTP requests; `Observable` represents an asynchronous stream.
