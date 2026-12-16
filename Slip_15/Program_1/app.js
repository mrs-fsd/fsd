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
