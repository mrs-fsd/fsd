# Full Stack Development-II Practical - Slip 7

Savitribai Phule Pune University | M.Sc. Computer Science Sem-III | CS-611-MJP

## Questions from the supplied practical slip
1. Create a Node.js application that reads data from multiple files asynchronously using promises and async/await.
2. Develop an Express.js application that defines routes for Create and Read operations on a resource (User).

> This folder contains two separate program folders. Follow each program's steps from opening VS Code through checking the output.

## Before starting
- Install VS Code and Node.js (LTS).
- In VS Code, use **File → Open Folder** and open this `Slip_XX` folder.
- For AngularJS HTML programs, internet is needed to load the AngularJS CDN; use Live Server.
- For Express programs, run the install commands shown below in that program's terminal.
- For Modern Angular programs, install Angular CLI and create a fresh Angular project as described. The supplied `.ts` files are source files to copy into that project.

## Program 1: Program 1 - Node.js Multiple Files Async/Await

### Code file
See `Program_1/`.

### Run from the beginning in VS Code
1. Open the program folder in VS Code.
2. Create app.js, file1.txt and file2.txt in the same folder.
3. Add sample text to both text files.
4. Open Terminal → New Terminal and run: node app.js
5. Check both contents printed in terminal.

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

## Program 2: Program 2 - Express User Create and Read

### Code file
See `Program_2/`.

### Run from the beginning in VS Code
1. Open this program folder in VS Code terminal.
2. Run: npm init -y
3. Run: npm install express
4. Save code as users.js.
5. Run: node users.js
6. Thunder Client POST http://localhost:3000/users with JSON {"id":1,"name":"Rahul","email":"rahul@example.com"}.
7. Thunder Client GET http://localhost:3000/users to read the stored users.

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

// Read all users
app.get("/users", (req, res) => {
  res.json(users);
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
