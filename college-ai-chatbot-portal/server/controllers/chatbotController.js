const FAQ = require('../models/FAQ');
const Unanswered = require('../models/Unanswered');
const ChatHistory = require('../models/ChatHistory');
const similarityCalculator = require('../ai/similarity');
const hfModel = require('../ai/hfModel');
const nlpProcessor = require('../ai/nlp');

// Handle chat message
const handleChat = async (req, res) => {
  try {
    const { message } = req.body;
    const userId = req.user ? req.user._id : null;
    
    if (!userId) {
      return res.status(401).json({ message: 'User must be authenticated to chat' });
    }
    
    if (!message || typeof message !== 'string' || message.trim().length === 0) {
      return res.status(400).json({ message: 'Please provide a valid message' });
    }
    
    const userQuestion = message.trim();
    
    // Save user message to chat history
    let chatHistory = await ChatHistory.findOne({ userId });
    if (!chatHistory) {
      chatHistory = new ChatHistory({
        userId,
        messages: []
      });
    }
    
    const userMsg = {
      text: userQuestion,
      sender: 'user',
      timestamp: new Date(),
      source: 'user'
    };
    chatHistory.messages.push(userMsg);
    chatHistory.lastMessageAt = new Date();
    
    // Step 1: Check if question is college-related
    const isCollegeRelated = nlpProcessor.isCollegeRelated(userQuestion);
    
    if (!isCollegeRelated) {
      const systemResponse = "I'm a college chatbot designed to help with academic and college-related questions. Please ask me about admissions, courses, facilities, or other college matters.";
      
      // Save bot response to history
      chatHistory.messages.push({
        text: systemResponse,
        sender: 'bot',
        timestamp: new Date(),
        source: 'system',
        confidence: 0
      });
      await chatHistory.save();
      
      return res.json({
        response: systemResponse,
        source: 'system',
        confidence: 0
      });
    }
    
    // Step 2: Search in FAQ database using similarity
    const faqs = await FAQ.find({});
    const { match, score } = similarityCalculator.findBestMatch(userQuestion, faqs);
    
    // Step 3: If good match found (confidence >= 0.75), return FAQ answer
    if (match && score >= 0.75) {
      // Save bot response to history
      chatHistory.messages.push({
        text: match.answer,
        sender: 'bot',
        timestamp: new Date(),
        source: 'faq',
        confidence: score,
        category: match.category
      });
      await chatHistory.save();
      
      return res.json({
        response: match.answer,
        source: 'faq',
        confidence: score,
        category: match.category
      });
    }
    
    // Step 4: If moderate match (0.5 <= confidence < 0.75), combine with HF model
    if (match && score >= 0.5) {
      try {
        const hfResponse = await hfModel.generateCollegeResponse(userQuestion);
        
        // Combine FAQ answer with HF model response
        const combinedResponse = `Based on our knowledge base: ${match.answer}\n\nAdditionally: ${hfResponse.answer}`;
        
        // Save bot response to history
        chatHistory.messages.push({
          text: combinedResponse,
          sender: 'bot',
          timestamp: new Date(),
          source: 'hybrid',
          confidence: Math.max(score, hfResponse.score || 0),
          category: match.category
        });
        await chatHistory.save();
        
        return res.json({
          response: combinedResponse,
          source: 'hybrid',
          confidence: Math.max(score, hfResponse.score || 0),
          category: match.category
        });
      } catch (error) {
        console.error('HuggingFace error:', error);
        
        // Save bot response to history
        chatHistory.messages.push({
          text: match.answer,
          sender: 'bot',
          timestamp: new Date(),
          source: 'faq',
          confidence: score,
          category: match.category
        });
        await chatHistory.save();
        
        return res.json({
          response: match.answer,
          source: 'faq',
          confidence: score,
          category: match.category
        });
      }
    }
    
    // Step 5: Use HuggingFace model for unknown questions
    try {
      const hfResponse = await hfModel.generateCollegeResponse(userQuestion);
      
      // If HF model confidence is low, save as unanswered
      if (hfResponse.score < 0.3) {
        await new Unanswered({
          question: userQuestion,
          userId: userId
        }).save();
      }
      
      // Save bot response to history
      chatHistory.messages.push({
        text: hfResponse.answer,
        sender: 'bot',
        timestamp: new Date(),
        source: 'ai',
        confidence: hfResponse.score || 0
      });
      await chatHistory.save();
      
      return res.json({
        response: hfResponse.answer,
        source: 'ai',
        confidence: hfResponse.score || 0
      });
    } catch (error) {
      console.error('AI model error:', error);
      
      // Save as unanswered question
      await new Unanswered({
        question: userQuestion,
        userId: userId
      }).save();
      
      const fallbackResponse = "I apologize, but I don't have enough information to answer your question accurately. Our admin team has been notified and will review your question. Please try rephrasing your question or contact support for immediate assistance.";
      
      // Save bot response to history
      chatHistory.messages.push({
        text: fallbackResponse,
        sender: 'bot',
        timestamp: new Date(),
        source: 'fallback',
        confidence: 0
      });
      await chatHistory.save();
      
      return res.json({
        response: fallbackResponse,
        source: 'fallback',
        confidence: 0
      });
    }
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ message: 'Error processing your message' });
  }
};

// Get chat history
const getChatHistory = async (req, res) => {
  try {
    const userId = req.user ? req.user._id : null;
    
    if (!userId) {
      return res.status(401).json({ message: 'User must be authenticated' });
    }
    
    const chatHistory = await ChatHistory.findOne({ userId });
    
    if (!chatHistory) {
      return res.json({ messages: [] });
    }
    
    // Return messages in the format expected by the frontend
    const messages = chatHistory.messages.map((msg, index) => ({
      id: msg._id || index + 1,
      text: msg.text,
      sender: msg.sender,
      timestamp: msg.timestamp,
      confidence: msg.confidence,
      source: msg.source,
      category: msg.category
    }));
    
    res.json({ messages });
  } catch (error) {
    console.error('Get chat history error:', error);
    res.status(500).json({ message: 'Error fetching chat history' });
  }
};

// Clear chat history
const clearChatHistory = async (req, res) => {
  try {
    const userId = req.user ? req.user._id : null;
    
    if (!userId) {
      return res.status(401).json({ message: 'User must be authenticated' });
    }
    
    await ChatHistory.findOneAndDelete({ userId });
    
    res.json({ message: 'Chat history cleared successfully' });
  } catch (error) {
    console.error('Clear chat history error:', error);
    res.status(500).json({ message: 'Error clearing chat history' });
  }
};

module.exports = {
  handleChat,
  getChatHistory,
  clearChatHistory
};