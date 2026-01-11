import { API_CONFIG } from '../utils/constants';

/**
 * AI Service for handling summaries
 * Demo mode only - no API integration
 */
class AIService {
  constructor() {
    this.demoMode = true;
  }

  /**
   * Generate demo summaries
   */
  generateDemoSummary(prompt, mode) {
    const demoSummaries = {
      brief: 'This is a concise summary of your study notes covering the main concepts and key takeaways in just a few sentences.',
      detailed: 'Detailed Summary:\n\n• Main Concept 1: This covers the foundational understanding required for this topic.\n• Main Concept 2: This expands on the first concept with supporting details.\n• Main Concept 3: Additional important information that ties everything together.\n\nKey Details: The comprehensive overview includes all important points organized by relevance.',
      keypoints: '• Primary concept: Essential foundation for understanding\n• Secondary points: Supporting arguments and evidence\n• Important details: Specific facts and figures\n• Critical takeaway: Main conclusion from the material\n• Application: How to apply this knowledge practically',
      flashcards: 'Q: What is the main concept covered in these notes?\nA: The foundational principle that forms the basis of understanding.\n\nQ: How do the supporting concepts relate to the main idea?\nA: They provide evidence, examples, and practical applications.\n\nQ: What is the most important takeaway?\nA: Understanding how all components work together as a system.',
      studyguide: 'STUDY GUIDE\n\nSection 1: Foundations\n- Definition of core concept\n- Historical context\n- Importance and relevance\n\nSection 2: Key Components\n- Component A and its function\n- Component B and its relationships\n- How they interact\n\nSection 3: Important Facts\n- Key statistics\n- Notable examples\n- Common misconceptions\n\nSection 4: Review Questions\n- What are the main points?\n- How do concepts relate?\n- What are practical applications?',
      explain: 'Imagine you\'re learning something new for the first time. Think of it like this: the basic concept is like the foundation of a house. The details and supporting information are like the walls and roof - they all work together to create something complete.\n\nIn simpler terms, the key idea is that these different pieces connect and support each other, just like how different ingredients in a recipe work together to make something delicious. The important thing to remember is that understanding how these parts fit together is more important than memorizing individual details.'
    };

    return demoSummaries[mode] || demoSummaries.brief;
  }

  /**
   * Generate summary (demo mode)
   * @param {string} prompt - The prompt text
   * @param {string} mode - The summary mode (brief, detailed, etc.)
   * @returns {Promise<string>} - The generated summary
   */
  async generateSummary(prompt, mode = 'brief') {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      return this.generateDemoSummary(prompt, mode);
    } catch (error) {
      console.error('AI Service Error:', error);
      throw new Error('Failed to generate summary. Please try again.');
    }
  }
}

export default new AIService();