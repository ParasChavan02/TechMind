const express = require('express');
const {
  getAllFAQs,
  getFAQCategories,
  createFAQ,
  updateFAQ,
  deleteFAQ,
  getFAQ,
  getUnansweredQuestions,
  markQuestionResolved,
  deleteUnansweredQuestion
} = require('../controllers/faqController');
const { authMiddleware, adminMiddleware } = require('../middlewares/authMiddleware');

const router = express.Router();

// Public routes (for chatbot to access FAQs)
// @route   GET /api/faq
// @desc    Get all FAQs
// @access  Public (for chatbot functionality)
router.get('/', getAllFAQs);

// @route   GET /api/faq/categories
// @desc    Get FAQ categories
// @access  Public
router.get('/categories', getFAQCategories);

// @route   GET /api/faq/:id
// @desc    Get single FAQ
// @access  Public
router.get('/:id', getFAQ);

// Protected Admin routes
// @route   POST /api/faq
// @desc    Create new FAQ
// @access  Private (Admin only)
router.post('/', authMiddleware, adminMiddleware, createFAQ);

// @route   PUT /api/faq/:id
// @desc    Update FAQ
// @access  Private (Admin only)
router.put('/:id', authMiddleware, adminMiddleware, updateFAQ);

// @route   DELETE /api/faq/:id
// @desc    Delete FAQ
// @access  Private (Admin only)
router.delete('/:id', authMiddleware, adminMiddleware, deleteFAQ);

// Unanswered questions routes
// @route   GET /api/faq/unanswered/questions
// @desc    Get unanswered questions
// @access  Private (Admin only)
router.get('/unanswered/questions', authMiddleware, adminMiddleware, getUnansweredQuestions);

// @route   PUT /api/faq/unanswered/:id/resolve
// @desc    Mark question as resolved
// @access  Private (Admin only)
router.put('/unanswered/:id/resolve', authMiddleware, adminMiddleware, markQuestionResolved);

// @route   DELETE /api/faq/unanswered/:id
// @desc    Delete unanswered question
// @access  Private (Admin only)
router.delete('/unanswered/:id', authMiddleware, adminMiddleware, deleteUnansweredQuestion);

module.exports = router;