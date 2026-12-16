# Full Stack Development-II Practical - Slip 2

Savitribai Phule Pune University | M.Sc. Computer Science Sem-III | CS-611-MJP

## Questions from the supplied practical slip
1. Write an AngularJS script to print details of bank (bank name, MICR code, IFSC code, address etc.) in tabular form using ng-repeat.
2. Create a simple Angular application that fetches data from an API using HttpClient. Implement an Observable to fetch data from an API endpoint.

> This folder contains two separate program folders. Follow each program's steps from opening VS Code through checking the output.

## Before starting
- Install VS Code and Node.js (LTS).
- In VS Code, use **File → Open Folder** and open this `Slip_XX` folder.
- For AngularJS HTML programs, internet is needed to load the AngularJS CDN; use Live Server.
- For Express programs, run the install commands shown below in that program's terminal.
- For Modern Angular programs, install Angular CLI and create a fresh Angular project as described. The supplied `.ts` files are source files to copy into that project.

## Program 1: Program 1 - AngularJS Bank Details

### Code file
See `Program_1/`.

### Run from the beginning in VS Code
1. Open the program folder in VS Code.
2. Open bank.html and save the supplied code.
3. Install Live Server extension if needed.
4. Right-click bank.html → Open with Live Server.
5. Check the bank details displayed in the HTML table.

### Code
```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Bank Details using ng-repeat</title>
  <script src="https://ajax.googleapis.com/ajax/libs/angularjs/1.8.2/angular.min.js"></script>
</head>
<body ng-app="myApp">
  <div ng-controller="myCtrl">
    <h2>Bank Details</h2>
    <table border="1" cellpadding="8">
      <tr><th>Bank Name</th><th>MICR Code</th><th>IFSC Code</th><th>Address</th></tr>
      <tr ng-repeat="bank in banks">
        <td>{{bank.name}}</td><td>{{bank.micr}}</td><td>{{bank.ifsc}}</td><td>{{bank.address}}</td>
      </tr>
    </table>
  </div>
  <script>
    const app = angular.module("myApp", []);
    app.controller("myCtrl", function($scope) {
      $scope.banks = [
        { name: "SBI", micr: "400002001", ifsc: "SBIN0001234", address: "Pune" },
        { name: "HDFC", micr: "411240002", ifsc: "HDFC0001234", address: "Mumbai" },
        { name: "ICICI", micr: "411229003", ifsc: "ICIC0001234", address: "Nashik" }
      ];
    });
  </script>
</body>
</html>
```

## Program 2: Program 2 - Angular HttpClient and Observable

### Code file
See `Program_2/`.

### Run from the beginning in VS Code
1. Install Node.js. In VS Code terminal run: npm install -g @angular/cli
2. Create project: ng new api-demo (choose CSS; routing can be No).
3. Run: cd api-demo
4. Replace src/app/app.component.ts with the supplied app.component.ts code.
5. Replace src/app/app.config.ts with the supplied app.config.ts code.
6. Run: ng serve --open
7. Wait for compilation; browser opens at http://localhost:4200. Internet is required for the API.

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

## Viva quick points
- `ng-repeat`: repeats an HTML element for each item in an AngularJS collection.
- `find()`: returns the first array element that matches a condition.
- `filter()`: returns all elements that match a condition.
- `map()`: creates a new array by transforming each element.
- Express middleware: runs during the request-response cycle.
- `express.json()`: parses incoming JSON request bodies.
- `async/await`: syntax for working with Promises.
- `HttpClient`: Angular service for HTTP requests; `Observable` represents an asynchronous stream.
