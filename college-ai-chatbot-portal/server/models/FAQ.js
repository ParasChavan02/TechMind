const mongoose = require('mongoose');

const faqSchema = new mongoose.Schema({
  question: {
    type: String,
    required: true,
    trim: true
  },
  answer: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    required: true,
    trim: true
  },
  embedding: {
    type: [Number],
    default: []
  }
}, {
  timestamps: true
});

// Create text index for search
faqSchema.index({ question: 'text', answer: 'text', category: 'text' });

module.exports = mongoose.model('FAQ', faqSchema);