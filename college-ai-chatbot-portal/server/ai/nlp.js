const natural = require('natural');

class NLPProcessor {
  constructor() {
    this.stemmer = natural.PorterStemmer;
    this.tokenizer = new natural.WordTokenizer();
    
    // Tech-related keywords for intent classification
    this.techKeywords = [
      'programming', 'coding', 'development', 'software', 'javascript', 'python', 'java',
      'react', 'node', 'express', 'mongodb', 'sql', 'database', 'api', 'frontend', 'backend',
      'artificial intelligence', 'ai', 'machine learning', 'ml', 'data science', 'neural network',
      'cloud', 'aws', 'azure', 'docker', 'kubernetes', 'devops', 'ci/cd', 'deployment',
      'web development', 'mobile', 'android', 'ios', 'flutter', 'react native',
      'cybersecurity', 'security', 'encryption', 'authentication', 'authorization',
      'algorithm', 'data structure', 'framework', 'library', 'git', 'github',
      'technology', 'tech', 'innovation', 'startup', 'career', 'interview', 'job'
    ];
  }

  // Check if a question is related to college/academic topics
  isCollegeRelated(text) {
    const lowerText = text.toLowerCase();
    
    // College-related keywords
    const collegeKeywords = [
      'college', 'admission', 'course', 'fee', 'scholarship', 'placement',
      'hostel', 'campus', 'faculty', 'library', 'canteen', 'gym', 'sports',
      'exam', 'semester', 'grade', 'cgpa', 'attendance', 'certificate',
      'degree', 'diploma', 'btech', 'bca', 'mca', 'bba', 'mba', 'bsc',
      'academic', 'study', 'student', 'education', 'university', 'transport',
      'wifi', 'internship', 'training', 'lab', 'infrastructure', 'accreditation',
      'ugc', 'naac', 'eligibility', 'documents', 'tc', 'migration', 'transcript'
    ];
    
    const hasCollegeKeywords = collegeKeywords.some(keyword => 
      lowerText.includes(keyword)
    );
    
    // College-related patterns
    const collegePatterns = [
      /admission/i,
      /fees?/i,
      /course/i,
      /college/i,
      /campus/i,
      /hostel/i,
      /placement/i,
      /scholarship/i,
      /eligibility/i
    ];
    
    const hasCollegePatterns = collegePatterns.some(pattern => 
      pattern.test(text)
    );
    
    return hasCollegeKeywords || hasCollegePatterns;
  }

  // Check if a question is related to tech topics
  isTechRelated(text) {
    const tokens = this.tokenizer.tokenize(text.toLowerCase());
    const stemmedTokens = tokens.map(token => this.stemmer.stem(token));
    
    // Check if any tech-related keywords are present
    const hasTechKeywords = this.techKeywords.some(keyword => 
      stemmedTokens.includes(this.stemmer.stem(keyword)) ||
      text.toLowerCase().includes(keyword)
    );
    
    // Additional patterns that suggest tech-related queries
    const techPatterns = [
      /how.*code/i,
      /what.*programming/i,
      /learn.*development/i,
      /build.*app/i,
      /create.*website/i,
      /technology/i,
      /software/i,
      /artificial intelligence/i,
      /machine learning/i,
      /web development/i
    ];
    
    const hasTechPatterns = techPatterns.some(pattern => 
      pattern.test(text)
    );
    
    return hasTechKeywords || hasTechPatterns;
  }

  // Extract key phrases from text
  extractKeyPhrases(text) {
    const tokens = this.tokenizer.tokenize(text.toLowerCase());
    const filteredTokens = tokens.filter(token => 
      token.length > 2 && !this.isStopWord(token)
    );
    
    return filteredTokens.map(token => this.stemmer.stem(token));
  }

  // Simple stop words check
  isStopWord(word) {
    const stopWords = [
      'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'for', 'from',
      'has', 'he', 'in', 'is', 'it', 'its', 'of', 'on', 'that', 'the',
      'to', 'was', 'will', 'with', 'the', 'this', 'but', 'they', 'have',
      'had', 'what', 'said', 'each', 'which', 'their', 'time', 'will',
      'about', 'if', 'up', 'out', 'many', 'then', 'them', 'these', 'so'
    ];
    
    return stopWords.includes(word.toLowerCase());
  }

  // Generate simple embedding (TF-IDF like)
  generateEmbedding(text) {
    const tokens = this.extractKeyPhrases(text);
    const embedding = [];
    
    // Create a simple vector based on token presence
    // This is a simplified version - in production, use proper word embeddings
    const vocabulary = this.techKeywords.concat([
      'what', 'how', 'when', 'where', 'who', 'why', 'which',
      'can', 'could', 'should', 'would', 'will', 'do', 'does'
    ]);
    
    vocabulary.forEach(word => {
      const stemmedWord = this.stemmer.stem(word);
      const count = tokens.filter(token => token === stemmedWord).length;
      embedding.push(count > 0 ? 1 : 0);
    });
    
    return embedding;
  }

  // Classify question intent
  classifyIntent(text) {
    const lowerText = text.toLowerCase();
    
    if (lowerText.includes('programming') || lowerText.includes('coding') || lowerText.includes('development')) {
      return 'programming';
    } else if (lowerText.includes('ai') || lowerText.includes('machine learning') || lowerText.includes('data science')) {
      return 'ai_ml';
    } else if (lowerText.includes('web') || lowerText.includes('frontend') || lowerText.includes('backend')) {
      return 'web_development';
    } else if (lowerText.includes('cloud') || lowerText.includes('devops') || lowerText.includes('deployment')) {
      return 'cloud_devops';
    } else if (lowerText.includes('career') || lowerText.includes('job') || lowerText.includes('interview')) {
      return 'career';
    } else {
      return 'general';
    }
  }

  // Process user input and extract relevant information
  processUserInput(text) {
    return {
      originalText: text,
      isTechRelated: this.isTechRelated(text),
      keyPhrases: this.extractKeyPhrases(text),
      intent: this.classifyIntent(text),
      embedding: this.generateEmbedding(text)
    };
  }
}

module.exports = new NLPProcessor();