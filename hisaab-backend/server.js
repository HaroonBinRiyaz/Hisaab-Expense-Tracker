import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import transactionRoutes from "./routes/Transactions.route.js";
import authRoutes from "./routes/Auth.route.js";

dotenv.config();

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL }));

app.use(express.json());
app.use("/api/transactions", transactionRoutes);
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Hisaab API is running" });
});

const PORT = process.env.PORT || 3000;
mongoose
.connect(process.env.MONGO_URI)
.then(()=>{
  console.log("Mongo DB Connected");
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
})
.catch((err) => {
  console.error("Mongo-DB Error: ", err.message);
})