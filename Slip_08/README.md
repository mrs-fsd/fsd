# Full Stack Development-II Practical - Slip 8

Savitribai Phule Pune University | M.Sc. Computer Science Sem-III | CS-611-MJP

## Questions from the supplied practical slip
1. Create a simple Angular application that fetches data from an API using HttpClient. Implement an Observable to fetch data from an API endpoint.
2. Develop an Express.js application that defines routes for Create, Update operations on a resource (Employee).

> This folder contains two separate program folders. Follow each program's steps from opening VS Code through checking the output.

## Before starting
- Install VS Code and Node.js (LTS).
- In VS Code, use **File → Open Folder** and open this `Slip_XX` folder.
- For AngularJS HTML programs, internet is needed to load the AngularJS CDN; use Live Server.
- For Express programs, run the install commands shown below in that program's terminal.
- For Modern Angular programs, install Angular CLI and create a fresh Angular project as described. The supplied `.ts` files are source files to copy into that project.

## Program 1: Program 1 - Angular HttpClient and Observable

### Code file
See `Program_1/`.

### Run from the beginning in VS Code
1. Install Angular CLI: npm install -g @angular/cli
2. Create project: ng new api-demo (choose CSS; routing can be No).
3. Run: cd api-demo
4. Replace src/app/app.component.ts with supplied code.
5. Replace src/app/app.config.ts with supplied code.
6. Run: ng serve --open
7. Browser opens at http://localhost:4200. Internet is required to fetch the API.

### Code
```typescript
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

interface ApiUser {
  id: number;
  name: string;
  email: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Users from API</h2>
    <p *ngIf="loading">Loading...</p>
    <p *ngIf="errorMessage">{{ errorMessage }}</p>
    <ul>
      <li *ngFor="let user of users">{{ user.name }} - {{ user.email }}</li>
    </ul>
  `
})
export class AppComponent implements OnInit {
  users: ApiUser[] = [];
  loading = true;
  errorMessage = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    const users$: Observable<ApiUser[]> =
      this.http.get<ApiUser[]>('https://jsonplaceholder.typicode.com/users');

    users$.subscribe({
      next: data => {
        this.users = data;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to fetch data from API.';
        this.loading = false;
      }
    });
  }
}
```

### Important Angular note
- These are standalone Angular component source files.
- Copy them into a fresh Angular CLI project at the paths specified above.
- For HttpClient, replace `src/app/app.config.ts` with the included `app.config.ts`.
- For the Input example, create `src/app/student.component.ts` from the included child component file.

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
8. Observe the updated employee in the PUT response.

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
