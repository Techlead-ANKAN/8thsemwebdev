const getProducts = (req, res) => {
    res.send("All products")
}

const getProductDetails = (req, res) => {
    res.send("Product Details")
}

module.exports = {
    getProducts,
    getProductDetails
}