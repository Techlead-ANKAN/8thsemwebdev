const express = require("express")
const app = express()

app.set("view engine", "ejs")

// middleware
app.use(express.urlencoded({extended: false}))

// get route -> show form
app.get("/", (req, res) => {
    res.render("form");
})

//post route -> receive form data
app.post("/submit", (req, res) => {
    // get form data
    const username = req.body.username

    //send data to result page
    res.render("result", {
        username: username
    })
})


app.listen(3000, ()=>{
    console.log("server listening on port 3000")
})
