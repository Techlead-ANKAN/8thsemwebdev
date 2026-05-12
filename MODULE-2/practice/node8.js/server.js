const express = require("express")
const app = express();

const userRoutes = require("./routes/userRoutes")

app.use(userRoutes);

app.listen(3000, () => {
    console.log("server listening on port 3000")
})