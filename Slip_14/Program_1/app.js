const students = [
  { name: "Rahul", percentage: 85 },
  { name: "Amit", percentage: 75 },
  { name: "Sneha", percentage: 85 },
  { name: "Priya", percentage: 90 }
];

const result = students
  .filter(student => student.percentage === 85)
  .map(student => student.name);

console.log("Students who got 85%:");
console.log(result);
