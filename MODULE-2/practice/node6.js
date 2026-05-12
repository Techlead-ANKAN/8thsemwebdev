const express = require("express")
const app = express()

app.get("/home", (req, res) => {
    res.send("Home Route")
})

app.get("/about", (req, res) => {
    res.send("About Route")
})

app.use((req, res) => {
    res.send("404 page not found")
})

app.listen(3000, () => {
    console.log("server listening on port 3000")
})