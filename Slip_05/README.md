# Full Stack Development-II Practical - Slip 5

Savitribai Phule Pune University | M.Sc. Computer Science Sem-III | CS-611-MJP

## Questions from the supplied practical slip
1. Create a simple Angular component that takes input data and displays it.
2. Implement a simple server using Node.js.

> This folder contains two separate program folders. Follow each program's steps from opening VS Code through checking the output.

## Before starting
- Install VS Code and Node.js (LTS).
- In VS Code, use **File → Open Folder** and open this `Slip_XX` folder.
- For AngularJS HTML programs, internet is needed to load the AngularJS CDN; use Live Server.
- For Express programs, run the install commands shown below in that program's terminal.
- For Modern Angular programs, install Angular CLI and create a fresh Angular project as described. The supplied `.ts` files are source files to copy into that project.

## Program 1: Program 1 - Angular Component Input and Display

### Code file
See `Program_1/`.

### Run from the beginning in VS Code
1. Install Angular CLI: npm install -g @angular/cli
2. Create project: ng new input-demo (choose CSS; routing can be No).
3. Run: cd input-demo
4. Create child component file: src/app/student.component.ts and paste the supplied StudentComponent code.
5. Replace src/app/app.component.ts with the supplied AppComponent code.
6. Run: ng serve --open
7. Browser opens at http://localhost:4200 and displays Rahul's name and age.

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

## Program 2: Program 2 - Node.js Simple HTTP Server

### Code file
See `Program_2/`.

### Run from the beginning in VS Code
1. Open the program folder in VS Code.
2. Create server.js and paste the supplied code.
3. Open Terminal → New Terminal.
4. Run: node server.js
5. Open browser and visit http://localhost:3000.
6. You should see Welcome to Node.js Server. Stop server with Ctrl+C.

### Code
```javascript
const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end("<h1>Welcome to Node.js Server</h1>");
});

server.listen(3000, () => {
  console.log("Server started at http://localhost:3000");
});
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
