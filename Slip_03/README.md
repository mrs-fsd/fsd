# Full Stack Development-II Practical - Slip 3

Savitribai Phule Pune University | M.Sc. Computer Science Sem-III | CS-611-MJP

## Questions from the supplied practical slip
1. Write an AngularJS script to display list of games stored in an array on click of button using ng-click and also demonstrate ng-init, ng-bind directive of AngularJS.
2. Find a company with a workforce greater than 30 in the array (use find by id method).

> This folder contains two separate program folders. Follow each program's steps from opening VS Code through checking the output.

## Before starting
- Install VS Code and Node.js (LTS).
- In VS Code, use **File → Open Folder** and open this `Slip_XX` folder.
- For AngularJS HTML programs, internet is needed to load the AngularJS CDN; use Live Server.
- For Express programs, run the install commands shown below in that program's terminal.
- For Modern Angular programs, install Angular CLI and create a fresh Angular project as described. The supplied `.ts` files are source files to copy into that project.

## Program 1: Program 1 - AngularJS Games using ng-click

### Code file
See `Program_1/`.

### Run from the beginning in VS Code
1. Open the program folder in VS Code.
2. Open games.html and save the supplied code.
3. Install Live Server extension if needed.
4. Right-click games.html → Open with Live Server.
5. Click Show Games and observe the list.

### Code
```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Games using AngularJS</title>
  <script src="https://ajax.googleapis.com/ajax/libs/angularjs/1.8.2/angular.min.js"></script>
</head>
<body ng-app="myApp">
  <div ng-controller="myCtrl" ng-init="message='Click the button to display games'">
    <h2>Games List</h2>
    <p ng-bind="message"></p>
    <button ng-click="showGames()">Show Games</button>
    <ul ng-show="visible">
      <li ng-repeat="game in games">{{game}}</li>
    </ul>
  </div>
  <script>
    const app = angular.module("myApp", []);
    app.controller("myCtrl", function($scope) {
      $scope.games = ["Cricket", "Football", "Hockey", "Basketball", "Tennis"];
      $scope.visible = false;
      $scope.showGames = function() {
        $scope.message = "Available Games:";
        $scope.visible = true;
      };
    });
  </script>
</body>
</html>
```

## Program 2: Program 2 - JavaScript Find Company

### Code file
See `Program_2/`.

### Run from the beginning in VS Code
1. Open company.js in VS Code and save the supplied code.
2. Open Terminal → New Terminal.
3. Run: node company.js
4. Observe the first company whose workforce is greater than 30.

### Code
```javascript
const companies = [
  { id: 1, name: "Google", workforce: 50 },
  { id: 2, name: "Microsoft", workforce: 25 },
  { id: 3, name: "Infosys", workforce: 40 },
  { id: 4, name: "TCS", workforce: 20 }
];

// find() returns the first matching element.
const result = companies.find(company => company.workforce > 30);

console.log("Company with workforce greater than 30:");
console.log(result || "No matching company found");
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
