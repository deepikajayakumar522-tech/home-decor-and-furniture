const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Temporary order storage
let orders = [];

// Health check
app.get("/api/health", (req, res) => {
    res.json({ ok: true, message: "Haven API Connected" });
});

// Get all orders
app.get("/api/orders", (req, res) => {
    res.json(orders);
});

// Place new order
app.post("/api/orders", (req, res) => {
    const { name, phone, address, items, total } = req.body;

    if (!name || !phone || !address || !items || items.length === 0) {
        return res.status(400).json({
            success: false,
            message: "Please provide all order details"
        });
    }

    const newOrder = {
        id: Date.now(),
        name,
        phone,
        address,
        items,
        total,
        date: new Date()
    };

    orders.push(newOrder);

    res.status(201).json({
        success: true,
        message: "Order placed successfully!",
        order: newOrder
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Haven server running on port ${PORT}`);
});