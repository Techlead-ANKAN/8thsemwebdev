const express = require("express");
const app = express();

// simple middleware
app.use((req, res, next) => {
    console.log("middleware executed");

    next();
})

// route
app.get("/", (req, res) => {
    res.send("home route")
})

app.listen(3000, () => {
    console.log("server running on port 3000");
})