// controllers/messageController.js
const Message = require("../models/message");

// Create a new message
exports.createMessage = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ message: "Message required" });
    }

    const newMessage = new Message({
      message,
      user: req.user.id,
    });

    await newMessage.save();

    return res.status(201).json({
      success: true,
      data: newMessage,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get all messages
exports.getMessage = async (req, res) => {
  try {
    const messages = await Message.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: messages,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.likeMessage = async (req, res) => {
  try {
    const { messageId } = req.params;
    const userId = req.user.id;

    const message = await Message.findById(messageId);
    if (!message) {
      console.log(`Message with ID ${messageId} not found.`);
      return res.status(404).json({ message: "Message not found" });
    }

    // Toggle like
    if (message.likes.includes(userId)) {
      message.likes.pull(userId); // If already liked, remove like
    } else {
      message.likes.push(userId); // Otherwise, add like
    }

    // Remove dislike if present
    if (message.dislikes.includes(userId)) {
      message.dislikes.pull(userId);
    }

    await message.save();

    return res.status(200).json({
      success: true,
      data: message,
    });
  } catch (error) {
    console.error("Error liking message:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.dislikeMessage = async (req, res) => {
  try {
    const { messageId } = req.params;
    const userId = req.user.id;

    const message = await Message.findById(messageId);
    if (!message) {
      console.log(`Message with ID ${messageId} not found.`);
      return res.status(404).json({ message: "Message not found" });
    }

    // Toggle dislike
    if (message.dislikes.includes(userId)) {
      message.dislikes.pull(userId); // If already disliked, remove dislike
    } else {
      message.dislikes.push(userId); // Otherwise, add dislike
    }

    // Remove like if present
    if (message.likes.includes(userId)) {
      message.likes.pull(userId);
    }

    await message.save();

    return res.status(200).json({
      success: true,
      data: message,
    });
  } catch (error) {
    console.error("Error disliking message:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};