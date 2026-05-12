const express = require("express")
const app = express()

app.set("view engine", "ejs")

// home route
app.get("/", (req, res) => {
    res.render("home", {
        title: "Home Page"
    })
})

// About Route
app.get("/about", (req, res) => {

    res.render("about", {
        title: "About Page"
    })

})

app.listen(3000, () => {
    console.log("server listening on port 3000")
})