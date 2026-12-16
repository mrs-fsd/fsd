const students = [
  { name: "Rahul", game: "Basketball" },
  { name: "Amit", game: "Cricket" },
  { name: "Sneha", game: "Basketball" },
  { name: "Priya", game: "Football" }
];

const result = students
  .filter(student => student.game === "Basketball")
  .map(student => student.name);

console.log("Students who play basketball:");
console.log(result);
