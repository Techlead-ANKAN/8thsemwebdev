const express = require("express")
const app = express()

const isLoggedIn = true;

const authMiddleware = (req, res, next) => {
    
    if(isLoggedIn){
        next();
    }else{
        res.send("Access Denied")
    }

}

app.get("/admin", authMiddleware, (req, res) => {
    res.send("Welcome Admin")
})

app.listen(3000, () => {
    console.log("server listening on port 3000")
})