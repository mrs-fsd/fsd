
const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Home Page
app.get("/", (req, res) => {
    res.send(`
        <h2>Add New Movie</h2>
        <form action="/movie" method="POST">
            Movie Name: <input type="text" name="name"><br><br>
            Year: <input type="number" name="year"><br><br>
            <button type="submit">Add Movie</button>
        </form>
    `);
});

// Create Movie
app.post("/movie", (req, res) => {
    const { name, year } = req.body;

    if (!name || !year) {
        return res.status(400).json({
            message: "Please enter movie details"
        });
    }

    res.status(201).json({
        message: "Movie Added Successfully",
        movie: {
            name: name,
            year: year
        }
    });
});

// Server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
