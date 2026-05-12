const express = require("express")
const app = express();

// 1. Logging middleware
app.use((req, res, next) => {
    console.log("Request received")
    console.log("url: ", req.url)
    console.log("method: ", req.method)
    next();
})

// 2. Admin blocker middleware
app.use((req, res, next) => {
    if(req.url === "/admin"){
        return res.send("Access denied")
    }
    next();
})

// 3. Custom middleware (route-specific)
const checkUser = (req, res, next) => {
    const user = "admin"

    if(user === "admin"){
        console.log("User verified")
    }else{
        console.log("User not verified")
    }
}

// routes

app.get("/", (req, res) => {
    res.send("home page")
})

app.get("/dashboard", checkUser, (req, res) => {
    res.send("dashboard page")
})

app.get("/admin", (req, res) => {
    res.send("Admin Page");
});

// start server 
app.listen(4500, () => {
    console.log("Server running...");
});