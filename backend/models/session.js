const mongoose = require("mongoose");

const sessionSchema = new mongoose.Schema({
  studentId: String,
  date: String,
  time: String,
  status: { type: String, default: "pending" }
});

module.exports = mongoose.model("Session", sessionSchema);