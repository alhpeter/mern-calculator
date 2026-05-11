import express from "express";
import cors from "cors";
import mongoose from "mongoose";

const app = express();
app.use(cors());
app.use(express.json());

// Mongo connect
mongoose.connect("mongodb://localhost:27017/calculatorDB");

// Schema
const calcSchema = new mongoose.Schema({
  expression: String,
  result: String
});

const Calc = mongoose.model("Calc", calcSchema);

// Save calculation
app.post("/save", async (req, res) => {
  const data = await Calc.create(req.body);
  res.json(data);
});

// Get history
app.get("/history", async (req, res) => {
  const data = await Calc.find();
  res.json(data);
});

app.listen(5000, () => {
  console.log("Server running on 5000");
});