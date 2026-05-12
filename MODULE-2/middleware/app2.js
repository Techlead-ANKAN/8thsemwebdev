const express = require("express")
const app = express();

app.use((req, res, next) => {
    console.log("request received")
    console.log(req.url);
    console.log(req.method);
    next();
})

// custom role middleware
const checkRole = (req, res, next) => {

    const role = req.query.role;

    if(role === "admin"){
        console.log("Role allowed")
        next();
    }else{
        console.log("role not allowed")
        res.end("Access denied")
    }
}


app.get("/", (req, res) => {
    res.send("home page")
})

app.get("/dashboard", checkRole, (req, res) => {
    res.send("dashboard page")
})


app.listen(3000, () => {
    console.log("server listening on port 3000")
})