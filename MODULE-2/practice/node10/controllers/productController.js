const { response } = require("express");

const products = [
    {
        id: 1,
        name: "iPhone 15",
        price: 80000
    },
    {
        id: 2,
        name: "Samsung S24",
        price: 75000
    },
    {
        id: 3,
        name: "MacBook Air M2",
        price: 120000
    },
    {
        id: 4,
        name: "Sony Headphones",
        price: 15000
    },
    {
        id: 5,
        name: "Asus ROG Laptop",
        price: 95000
    }
];

const getProducts = (req, res) => {
    res.json(products)
}

module.exports = getProducts