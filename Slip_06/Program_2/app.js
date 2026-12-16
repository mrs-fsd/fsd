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
