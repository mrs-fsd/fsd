
const express = require("express");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

function validateUser(req, res, next) {
    const { name, age } = req.body;

    if (!name || !Number.isInteger(Number(age)) || Number(age) <= 0) {
        return res.send("Invalid Input Data");
    }

    next();
}

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html");
});

app.post("/user", validateUser, (req, res) => {
    res.send("User Data Submitted Successfully. Name: " +
        req.body.name + ", Age: " + req.body.age);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
