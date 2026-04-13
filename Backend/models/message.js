// models/message.js
const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
  message: {
    type: String,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    required: true,
  },
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
  }],
  dislikes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
  }],
}, { timestamps: true });

module.exports = mongoose.model("Message", messageSchema);