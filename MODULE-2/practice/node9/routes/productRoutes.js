const express = require("express")

const router = express.Router()

const {
    getProducts,
    getProductDetails
} = require("../controllers/productController")

router.get("/products", getProducts)

router.get("/product-details", getProductDetails)

module.exports = router