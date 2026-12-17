import express from "express";
import Transaction from "../models/Transaction.model.js";
import protect from "../middleware/Auth.middleware.js";

const router = express.Router();

router.use(protect); // every route below requires a valid token

router.get("/", async (req, res) => {

    try {
        const transactions = await Transaction.find({ user: req.userId }).sort({
        date: -1,
        createdAt: -1,
        });
        res.json(transactions);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.post("/", async (req, res) => {
    try {
        const { name, category, type, date, amount } = req.body;
        const transaction = await Transaction.create({
        name, category, type, date, amount,
        user: req.userId,
        });
        res.status(201).json(transaction);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const deleted = await Transaction.findOneAndDelete({
        _id: req.params.id,
        user: req.userId,
        });
        if (!deleted) {
        return res.status(404).json({ message: "Transaction not found" });
        }
        res.json({ message: "Deleted", id: req.params.id });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

export default router;