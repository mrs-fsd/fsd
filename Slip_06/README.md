# Full Stack Development-II Practical - Slip 6

Savitribai Phule Pune University | M.Sc. Computer Science Sem-III | CS-611-MJP

## Questions from the supplied practical slip
1. Develop an Express.js application that defines routes for Create and Read operations on a resource (products).
2. Find a company with a workforce greater than 30 in the array (using find by id method).

> This folder contains two separate program folders. Follow each program's steps from opening VS Code through checking the output.

## Before starting
- Install VS Code and Node.js (LTS).
- In VS Code, use **File → Open Folder** and open this `Slip_XX` folder.
- For AngularJS HTML programs, internet is needed to load the AngularJS CDN; use Live Server.
- For Express programs, run the install commands shown below in that program's terminal.
- For Modern Angular programs, install Angular CLI and create a fresh Angular project as described. The supplied `.ts` files are source files to copy into that project.

## Program 1: Program 1 - Express Products Create and Read

### Code file
See `Program_1/`.

### Run from the beginning in VS Code
1. Open this program folder in VS Code terminal.
2. Run: npm init -y
3. Run: npm install express
4. Save code as products.js.
5. Run: node products.js
6. Use Thunder Client: POST http://localhost:3000/products with JSON {"id":1,"name":"Laptop","price":50000}.
7. Then send GET http://localhost:3000/products to see the product list.

### Code
```javascript
const express = require("express");
const app = express();
app.use(express.json());

let products = [];

// Create Product
app.post("/products", (req, res) => {
  const item = req.body;
  products.push(item);
  res.status(201).json({ message: "Product created successfully", product: item });
});

// Read all products
app.get("/products", (req, res) => {
  res.json(products);
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
```

### API test examples
- Install the Thunder Client extension in VS Code.
- Use the method, URL and JSON body stated in the run steps.
- Keep the terminal running while testing. Press `Ctrl+C` to stop the server.

## Program 2: Program 2 - JavaScript Find Company

### Code file
See `Program_2/`.

### Run from the beginning in VS Code
1. Open company.js in VS Code.
2. Open Terminal → New Terminal.
3. Run: node company.js
4. Observe the first matching company in terminal.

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
