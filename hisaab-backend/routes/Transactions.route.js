import express from "express";
import Transaction from "../models/Transaction.model.js";

const router = express.Router();

// GET all transactions (newest first)
router.get("/", async (req, res) => {
    try {
    const transactions = await Transaction.find().sort({
        date: -1,
        createdAt: -1,
    });
    res.json(transactions);
    } catch (err) {
    res.status(500).json({ message: err.message });
    }
});

// POST a new transaction
router.post("/", async (req, res) => {
    try {
    const transaction = await Transaction.create(req.body);
    res.status(201).json(transaction);
    } catch (err) {
    res.status(400).json({ message: err.message });
    }
});

// DELETE a transaction
router.delete("/:id", async (req, res) => {
    try {
    const deleted = await Transaction.findByIdAndDelete(req.params.id);
    if (!deleted) {
        return res.status(404).json({ message: "Transaction not found" });
    }
    res.json({ message: "Deleted", id: req.params.id });
    } catch (err) {
    res.status(400).json({ message: err.message });
    }
});

export default router;
