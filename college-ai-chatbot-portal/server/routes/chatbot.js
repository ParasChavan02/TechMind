const express = require('express');
const {
  handleChat,
  getChatHistory,
  clearChatHistory
} = require('../controllers/chatbotController');
const { authMiddleware } = require('../middlewares/authMiddleware');

const router = express.Router();

// @route   POST /api/chat
// @desc    Send message to chatbot
// @access  Private
router.post('/', authMiddleware, handleChat);

// @route   GET /api/chat/history
// @desc    Get chat history
// @access  Private
router.get('/history', authMiddleware, getChatHistory);

// @route   DELETE /api/chat/history
// @desc    Clear chat history
// @access  Private
router.delete('/history', authMiddleware, clearChatHistory);

module.exports = router;