const express =  require("express")
const router = express.Router()

const {
    getAllEmployees,
    getEmployee
} = require("../controllers/employeeController")

const customMiddleware = require("../middlewares/customMiddleware")

router.get("/employees", customMiddleware, getAllEmployees)

router.get("/employee/:id",customMiddleware, getEmployee)

const authMiddleware = require("../middlewares/authMiddleware")

router.get("/admin/employees", authMiddleware, getAllEmployees)

module.exports = router