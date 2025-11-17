const natural = require('natural');

class SimilarityCalculator {
  constructor() {
    this.tokenizer = new natural.WordTokenizer();
    this.stemmer = natural.PorterStemmer;
  }

  // Calculate cosine similarity between two text strings
  calculateSimilarity(text1, text2) {
    const tokens1 = this.preprocessText(text1);
    const tokens2 = this.preprocessText(text2);
    
    const vector1 = this.createVector(tokens1);
    const vector2 = this.createVector(tokens2);
    
    return this.cosineSimilarity(vector1, vector2);
  }

  // Preprocess text: tokenize, lowercase, stem
  preprocessText(text) {
    const tokens = this.tokenizer.tokenize(text.toLowerCase());
    return tokens.map(token => this.stemmer.stem(token));
  }

  // Create TF-IDF vector
  createVector(tokens) {
    const termFreq = {};
    tokens.forEach(token => {
      termFreq[token] = (termFreq[token] || 0) + 1;
    });
    
    // Simple TF (Term Frequency) for now
    const totalTokens = tokens.length;
    const vector = {};
    
    Object.keys(termFreq).forEach(term => {
      vector[term] = termFreq[term] / totalTokens;
    });
    
    return vector;
  }

  // Calculate cosine similarity between two vectors
  cosineSimilarity(vector1, vector2) {
    const keys1 = Object.keys(vector1);
    const keys2 = Object.keys(vector2);
    const allKeys = [...new Set([...keys1, ...keys2])];
    
    let dotProduct = 0;
    let magnitude1 = 0;
    let magnitude2 = 0;
    
    allKeys.forEach(key => {
      const val1 = vector1[key] || 0;
      const val2 = vector2[key] || 0;
      
      dotProduct += val1 * val2;
      magnitude1 += val1 * val1;
      magnitude2 += val2 * val2;
    });
    
    if (magnitude1 === 0 || magnitude2 === 0) return 0;
    
    return dotProduct / (Math.sqrt(magnitude1) * Math.sqrt(magnitude2));
  }

  // Find best matching FAQ from a list
  findBestMatch(userQuestion, faqs) {
    let bestMatch = null;
    let highestScore = 0;
    
    faqs.forEach(faq => {
      const score = this.calculateSimilarity(userQuestion, faq.question);
      if (score > highestScore) {
        highestScore = score;
        bestMatch = faq;
      }
    });
    
    return {
      match: bestMatch,
      score: highestScore
    };
  }
}

module.exports = new SimilarityCalculator();