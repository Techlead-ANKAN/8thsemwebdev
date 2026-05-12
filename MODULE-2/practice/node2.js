const express = require("express");
const app = express();

app.use((req, res, next) => {
    console.log(req.method);
    console.log(req.url);
    next();
})

app.get("/home", (req, res) => {
    res.send("home page")
})

app.get("/about", (req, res) => {
    res.send("about page");
})

app.get("/contact", (req, res) => {
    res.send("contact page")
})

app.listen(3000, () => {
    console.log("server listening on port 3000")
})