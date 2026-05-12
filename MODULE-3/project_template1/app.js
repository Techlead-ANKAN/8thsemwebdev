const express = require('express')
const app = express();

// set ejs as view engine
app.set("view engine", "ejs");

// route
app.get("/", (req, res) => {
    res.render("home", {
        name: "Ankan",
        age: 17,
        friends: ["Jeet, Anjita, Sohini"]
    })
})

// start server
app.listen(3000, () => {
    console.log("server listening on port 3000");
})