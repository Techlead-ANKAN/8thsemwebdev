const express = require("express")
const app = express();

// admin middleware
const adminMiddleware = (req, res, next) => {
    console.log("Admin middleware exec")

    next();
}

// user middleware
const userMiddleware = (req, res, next) => {
    console.log("user middleware exec")

    next();
}

app.get("/admin", adminMiddleware, (req, res) => {
    res.send("welcome admin")
});

app.get("/user", userMiddleware, (req, res) => {
    res.send("user page")
})

app.listen(3000, () => {
    console.log("server listening on port 3000")
})