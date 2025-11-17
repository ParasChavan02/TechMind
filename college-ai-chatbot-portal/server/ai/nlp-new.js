const natural = require('natural');

class NLPProcessor {
  constructor() {
    this.stemmer = natural.PorterStemmer;
    this.tokenizer = new natural.WordTokenizer();
    
    // College-related keywords for intent classification
    this.collegeKeywords = [
      'admission', 'admissions', 'course', 'courses', 'program', 'programs',
      'degree', 'degrees', 'faculty', 'professor', 'teacher', 'class', 'classes',
      'semester', 'exam', 'exams', 'test', 'grade', 'grades', 'gpa',
      'library', 'hostel', 'dormitory', 'campus', 'cafeteria', 'lab', 'laboratory',
      'fee', 'fees', 'tuition', 'scholarship', 'scholarships', 'financial aid',
      'placement', 'placements', 'job', 'jobs', 'career', 'careers', 'internship',
      'college', 'university', 'school', 'education', 'academic', 'study', 'student'
    ];
  }

  // Check if a question is related to college topics
  isCollegeRelated(text) {
    const tokens = this.tokenizer.tokenize(text.toLowerCase());
    const stemmedTokens = tokens.map(token => this.stemmer.stem(token));
    
    // Check if any college-related keywords are present
    const hasCollegeKeywords = this.collegeKeywords.some(keyword => 
      stemmedTokens.includes(this.stemmer.stem(keyword)) ||
      text.toLowerCase().includes(keyword)
    );
    
    // Additional patterns that suggest college-related queries
    const collegePatterns = [
      /what.*course/i,
      /how.*admission/i,
      /when.*semester/i,
      /where.*campus/i,
      /who.*faculty/i,
      /college/i,
      /university/i,
      /academic/i,
      /education/i
    ];
    
    const hasCollegePatterns = collegePatterns.some(pattern => 
      pattern.test(text)
    );
    
    return hasCollegeKeywords || hasCollegePatterns;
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
    const vocabulary = this.collegeKeywords.concat([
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
    
    if (lowerText.includes('admission') || lowerText.includes('apply')) {
      return 'admission';
    } else if (lowerText.includes('course') || lowerText.includes('program')) {
      return 'academic';
    } else if (lowerText.includes('fee') || lowerText.includes('scholarship')) {
      return 'financial';
    } else if (lowerText.includes('campus') || lowerText.includes('facility')) {
      return 'facilities';
    } else if (lowerText.includes('placement') || lowerText.includes('job')) {
      return 'placement';
    } else {
      return 'general';
    }
  }

  // Process user input and extract relevant information
  processUserInput(text) {
    return {
      originalText: text,
      isCollegeRelated: this.isCollegeRelated(text),
      keyPhrases: this.extractKeyPhrases(text),
      intent: this.classifyIntent(text),
      embedding: this.generateEmbedding(text)
    };
  }
}

module.exports = new NLPProcessor();