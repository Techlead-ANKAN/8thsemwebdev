const express = require("express")

const router = express.Router();

const {
    getAllStudents,
    getStudent
} = require("../controllers/studentController")


router.get("/students", getAllStudents)

router.get("/student/:id", getStudent)

const authMiddleware = require("../middlewares/authMiddleware")

router.get("/admin/students", authMiddleware, getAllStudents)

module.exports = router