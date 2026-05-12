const express = require("express")
const app = express()

// middleware 1
app.use((req, res, next) => {
    console.log("middlware 1 exec");

    next();
})

// middleware 2
app.use((req, res, next) => {
    console.log("middlware 2 exec");

    next();
})

app.get("/", (req, res) => {
    res.send("home route")
})


app.listen(3000, () => {
    console.log("server listening on port 3000");
})