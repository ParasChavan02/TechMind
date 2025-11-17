const FAQ = require('../models/FAQ');
const Unanswered = require('../models/Unanswered');
const nlpProcessor = require('../ai/nlp');

// Get all FAQs
const getAllFAQs = async (req, res) => {
  try {
    const { category, search, page = 1, limit = 10 } = req.query;
    
    let query = {};
    
    // Filter by category
    if (category && category !== 'all') {
      query.category = category;
    }
    
    // Search functionality
    if (search) {
      query.$or = [
        { question: { $regex: search, $options: 'i' } },
        { answer: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } }
      ];
    }
    
    const totalFAQs = await FAQ.countDocuments(query);
    const faqs = await FAQ.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    res.json({
      faqs,
      totalPages: Math.ceil(totalFAQs / limit),
      currentPage: page,
      totalFAQs
    });
  } catch (error) {
    console.error('Get FAQs error:', error);
    res.status(500).json({ message: 'Error fetching FAQs' });
  }
};

// Get FAQ categories
const getFAQCategories = async (req, res) => {
  try {
    const categories = await FAQ.distinct('category');
    res.json({ categories });
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({ message: 'Error fetching categories' });
  }
};

// Create new FAQ
const createFAQ = async (req, res) => {
  try {
    const { question, answer, category } = req.body;
    
    // Validation
    if (!question || !answer || !category) {
      return res.status(400).json({ message: 'Please provide question, answer, and category' });
    }
    
    // Generate embedding for better similarity search
    const embedding = nlpProcessor.generateEmbedding(question);
    
    const faq = new FAQ({
      question: question.trim(),
      answer: answer.trim(),
      category: category.trim(),
      embedding
    });
    
    await faq.save();
    
    res.status(201).json({
      message: 'FAQ created successfully',
      faq
    });
  } catch (error) {
    console.error('Create FAQ error:', error);
    res.status(500).json({ message: 'Error creating FAQ' });
  }
};

// Update FAQ
const updateFAQ = async (req, res) => {
  try {
    const { id } = req.params;
    const { question, answer, category } = req.body;
    
    // Validation
    if (!question || !answer || !category) {
      return res.status(400).json({ message: 'Please provide question, answer, and category' });
    }
    
    // Generate new embedding
    const embedding = nlpProcessor.generateEmbedding(question);
    
    const faq = await FAQ.findByIdAndUpdate(
      id,
      {
        question: question.trim(),
        answer: answer.trim(),
        category: category.trim(),
        embedding
      },
      { new: true }
    );
    
    if (!faq) {
      return res.status(404).json({ message: 'FAQ not found' });
    }
    
    res.json({
      message: 'FAQ updated successfully',
      faq
    });
  } catch (error) {
    console.error('Update FAQ error:', error);
    res.status(500).json({ message: 'Error updating FAQ' });
  }
};

// Delete FAQ
const deleteFAQ = async (req, res) => {
  try {
    const { id } = req.params;
    
    const faq = await FAQ.findByIdAndDelete(id);
    
    if (!faq) {
      return res.status(404).json({ message: 'FAQ not found' });
    }
    
    res.json({ message: 'FAQ deleted successfully' });
  } catch (error) {
    console.error('Delete FAQ error:', error);
    res.status(500).json({ message: 'Error deleting FAQ' });
  }
};

// Get single FAQ
const getFAQ = async (req, res) => {
  try {
    const { id } = req.params;
    
    const faq = await FAQ.findById(id);
    
    if (!faq) {
      return res.status(404).json({ message: 'FAQ not found' });
    }
    
    res.json({ faq });
  } catch (error) {
    console.error('Get FAQ error:', error);
    res.status(500).json({ message: 'Error fetching FAQ' });
  }
};

// Get unanswered questions
const getUnansweredQuestions = async (req, res) => {
  try {
    const { page = 1, limit = 10, resolved } = req.query;
    
    let query = {};
    if (resolved !== undefined) {
      query.resolved = resolved === 'true';
    }
    
    const totalQuestions = await Unanswered.countDocuments(query);
    const questions = await Unanswered.find(query)
      .populate('userId', 'name email')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    res.json({
      questions,
      totalPages: Math.ceil(totalQuestions / limit),
      currentPage: page,
      totalQuestions
    });
  } catch (error) {
    console.error('Get unanswered questions error:', error);
    res.status(500).json({ message: 'Error fetching unanswered questions' });
  }
};

// Mark unanswered question as resolved
const markQuestionResolved = async (req, res) => {
  try {
    const { id } = req.params;
    
    const question = await Unanswered.findByIdAndUpdate(
      id,
      { resolved: true },
      { new: true }
    );
    
    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }
    
    res.json({
      message: 'Question marked as resolved',
      question
    });
  } catch (error) {
    console.error('Mark resolved error:', error);
    res.status(500).json({ message: 'Error marking question as resolved' });
  }
};

// Delete unanswered question
const deleteUnansweredQuestion = async (req, res) => {
  try {
    const { id } = req.params;
    
    const question = await Unanswered.findByIdAndDelete(id);
    
    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }
    
    res.json({ message: 'Question deleted successfully' });
  } catch (error) {
    console.error('Delete unanswered question error:', error);
    res.status(500).json({ message: 'Error deleting question' });
  }
};

module.exports = {
  getAllFAQs,
  getFAQCategories,
  createFAQ,
  updateFAQ,
  deleteFAQ,
  getFAQ,
  getUnansweredQuestions,
  markQuestionResolved,
  deleteUnansweredQuestion
};