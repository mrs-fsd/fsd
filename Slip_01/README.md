# Full Stack Development-II Practical - Slip 1

Savitribai Phule Pune University | M.Sc. Computer Science Sem-III | CS-611-MJP

## Questions from the supplied practical slip
1. Write an AngularJS script for addition of two numbers using ng-init, ng-model & ng-bind. Also demonstrate ng-show, ng-disabled, ng-click directives on button component.
2. Create a Node.js application that reads data from multiple files asynchronously using promises and async/await.

> This folder contains two separate program folders. Follow each program's steps from opening VS Code through checking the output.

## Before starting
- Install VS Code and Node.js (LTS).
- In VS Code, use **File → Open Folder** and open this `Slip_XX` folder.
- For AngularJS HTML programs, internet is needed to load the AngularJS CDN; use Live Server.
- For Express programs, run the install commands shown below in that program's terminal.
- For Modern Angular programs, install Angular CLI and create a fresh Angular project as described. The supplied `.ts` files are source files to copy into that project.

## Program 1: Program 1 - AngularJS Addition

### Code file
See `Program_1/`.

### Run from the beginning in VS Code
1. Open VS Code → File → Open Folder and select this program folder.
2. Create/open addition.html and paste the supplied code.
3. Save the file. Install the Live Server extension if it is not installed.
4. Right-click addition.html → Open with Live Server.
5. In the browser, enter two numbers and click Add. Check the displayed result.

### Code
```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>AngularJS Addition</title>
  <script src="https://ajax.googleapis.com/ajax/libs/angularjs/1.8.2/angular.min.js"></script>
</head>
<body ng-app="myApp">
  <div ng-controller="myCtrl" ng-init="num1=10; num2=20">
    <h2>Addition of Two Numbers</h2>
    <label>First number: <input type="number" ng-model="num1"></label><br><br>
    <label>Second number: <input type="number" ng-model="num2"></label><br><br>
    <button ng-click="add()" ng-disabled="num1 === null || num2 === null">Add</button>
    <p ng-show="showResult">Result: <strong ng-bind="result"></strong></p>
  </div>
  <script>
    const app = angular.module("myApp", []);
    app.controller("myCtrl", function($scope) {
      $scope.showResult = false;
      $scope.add = function() {
        $scope.result = Number($scope.num1) + Number($scope.num2);
        $scope.showResult = true;
      };
    });
  </script>
</body>
</html>
```

## Program 2: Program 2 - Node.js Multiple Files Async/Await

### Code file
See `Program_2/`.

### Run from the beginning in VS Code
1. Open this program folder in VS Code.
2. Create app.js, file1.txt and file2.txt in the same folder.
3. Put some text in each .txt file; use the sample text in the README.
4. Open Terminal → New Terminal.
5. Run: node app.js
6. Check the two file contents printed in the terminal.

### Code
```javascript
const fs = require("fs").promises;

async function readMultipleFiles() {
  try {
    const [data1, data2] = await Promise.all([
      fs.readFile("file1.txt", "utf8"),
      fs.readFile("file2.txt", "utf8")
    ]);

    console.log("File 1:", data1);
    console.log("File 2:", data2);
  } catch (error) {
    console.error("Unable to read files:", error.message);
  }
}

readMultipleFiles();
```

Sample text files are included in this folder: `file1.txt` and `file2.txt`.

## Viva quick points
- `ng-repeat`: repeats an HTML element for each item in an AngularJS collection.
- `find()`: returns the first array element that matches a condition.
- `filter()`: returns all elements that match a condition.
- `map()`: creates a new array by transforming each element.
- Express middleware: runs during the request-response cycle.
- `express.json()`: parses incoming JSON request bodies.
- `async/await`: syntax for working with Promises.
- `HttpClient`: Angular service for HTTP requests; `Observable` represents an asynchronous stream.
