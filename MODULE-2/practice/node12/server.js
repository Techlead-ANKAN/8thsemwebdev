const express = require("express")
const app = express()

const employeeRoutes = require("./routes/employeeRoutes")

app.use(employeeRoutes)

app.use((req, res) => {
    res.send("404 page not found")
})


app.listen(3000, ()=>{
    console.log("server running on port 3000")
})