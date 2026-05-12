const express = require("express")
const app = express();

// Normal Route
app.get("/home", (req, res) => {

    res.send("Home Page");

});

// Route That Creates Error
app.get("/error", (req, res, next) => {

    // Creating manual error
    next(new Error("Something Went Wrong"));

});

// custom error middleware
app.use((err, req, res, next) => {
    res.send(err.message)
})

app.listen(3000, ()=>{
    console.log("server listening on port 3000")
})