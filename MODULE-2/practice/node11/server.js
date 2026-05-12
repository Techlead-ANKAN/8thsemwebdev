const express = require("express")
const app = express();

const studentRoutes = require("./routes/studentRoute")

app.use(studentRoutes)

// invalid route handling
app.use((req, res) => {
    res.send("404 page not found")
})

app.listen(3000, ()=>{
    console.log("server listening on port 3000")
})