// routes/messageRoutes.js
const express = require("express");
const router = express.Router();
const { createMessage, getMessage, likeMessage, dislikeMessage } = require("../controllers/messageController");
const authMiddleware = require("../middleware/authMiddleware");

// Routes
router.post("/createMessage", authMiddleware, createMessage);
router.get("/getMessage", getMessage);
router.post('/likeMessage/:messageId', authMiddleware, likeMessage);
router.post("/dislikeMessage/:messageId", authMiddleware, dislikeMessage);

module.exports = router;