const express = require("express");
const app = express();
app.use(express.json());

let movies = [];

// Create Movie
app.post("/movies", (req, res) => {
  const item = req.body;
  movies.push(item);
  res.status(201).json({ message: "Movie created successfully", movie: item });
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
