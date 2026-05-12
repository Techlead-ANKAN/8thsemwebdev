const express = require("express")
const app = express()

// setting ejs as template engine
app.set("view engine", "ejs");

// Home Route
app.get("/", (req, res) => {
    res.render("home", {
        name: "Ankan",
        course: "B.Tech in CSE",
        college: "HITK"
    })
})

// Profile Route
app.get("/profile", (req, res)=>{
    const skills = [
        "HTML", "CSS", "JS", "JAVA"
    ]

    res.render("profile", {
        age: 22,
        skills: skills
    })
})

app.listen(3000, () => {
    console.log("server listening on port 3000")
})