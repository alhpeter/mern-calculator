const mongoose = require("mongoose");

const calculationSchema = new mongoose.Schema({
  expression: String,
  result: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Calculation", calculationSchema);