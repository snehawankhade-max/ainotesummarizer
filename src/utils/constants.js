// Summary modes configuration
export const SUMMARY_MODES = [
  { 
    id: 'brief', 
    name: 'Brief', 
    desc: 'Quick overview',
    prompt: (text) => `Provide a concise summary of the following study notes in 2-3 sentences, capturing only the most essential points:\n\n${text}`
  },
  { 
    id: 'detailed', 
    name: 'Detailed', 
    desc: 'Comprehensive',
    prompt: (text) => `Create a comprehensive summary of these study notes. Include all key concepts, important details, and main ideas. Organize by topics:\n\n${text}`
  },
  { 
    id: 'keypoints', 
    name: 'Key Points', 
    desc: 'Bullet list',
    prompt: (text) => `Extract and list the key points from these study notes. Format as bullet points with clear, concise statements:\n\n${text}`
  },
  { 
    id: 'flashcards', 
    name: 'Flashcards', 
    desc: 'Q&A format',
    prompt: (text) => `Convert these study notes into flashcard format. Create Q&A pairs that would help someone study this material. Format each as "Q: [question]\nA: [answer]":\n\n${text}`
  },
  { 
    id: 'studyguide', 
    name: 'Study Guide', 
    desc: 'Structured',
    prompt: (text) => `Transform these notes into a structured study guide with sections, main concepts, definitions, and important facts to remember:\n\n${text}`
  },
  { 
    id: 'explain', 
    name: 'Explain', 
    desc: 'Simplified',
    prompt: (text) => `Explain these study notes in simple terms as if teaching to someone new to the topic. Use analogies and examples where helpful:\n\n${text}`
  }
];

// Demo mode - no API configuration
export const API_CONFIG = {
  demoMode: true
};

// Storage keys
export const STORAGE_KEYS = {
  summaryPrefix: 'summary:'
};