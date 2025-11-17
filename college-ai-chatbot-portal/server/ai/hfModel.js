const { GoogleGenerativeAI } = require('@google/generative-ai');

class GeminiModel {
  constructor() {
    this.apiKey = process.env.GEMINI_API_KEY || 'AIzaSyDRop5YBu5wwYlgifsG6cTaLB8UxJ7bmqM';
    this.genAI = new GoogleGenerativeAI(this.apiKey);
    this.model = this.genAI.getGenerativeModel({ model: 'gemini-pro' });
  }

  async generateCollegeResponse(question) {
    try {
      const prompt = `You are a college enquiry assistant chatbot. Answer the following question about college admissions, courses, facilities, fees, placements, hostel, campus life, or academic matters.

Question: ${question}

Provide a helpful, accurate, and concise answer. If you don't have specific information, provide a general helpful response about college-related topics.`;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      return {
        answer: text || "I'm sorry, I couldn't generate a response. Please try rephrasing your question.",
        score: 0.6
      };
    } catch (error) {
      console.error('Gemini API error:', error);
      return {
        answer: "I apologize, but I'm having trouble processing your question right now. Please try asking in a different way or contact support.",
        score: 0,
        error: error.message
      };
    }
  }
}

module.exports = new GeminiModel();