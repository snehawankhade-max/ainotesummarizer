import { STORAGE_KEYS } from '../utils/constants';

/**
 * Storage Service for handling persistent data
 */
class StorageService {
  /**
   * Save a summary to storage
   * @param {Object} summaryData - Summary object to save
   */
  async saveSummary(summaryData) {
    try {
      const key = `${STORAGE_KEYS.summaryPrefix}${summaryData.id}`;
      localStorage.setItem(key, JSON.stringify(summaryData));
      return true;
    } catch (error) {
      console.error('Error saving summary:', error);
      return false;
    }
  }

  /**
   * Load all summaries from storage
   * @returns {Promise<Array>} - Array of saved summaries
   */
  async loadAllSummaries() {
    try {
      const summaries = [];
      const prefix = STORAGE_KEYS.summaryPrefix;
      
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith(prefix)) {
          try {
            const data = localStorage.getItem(key);
            if (data) {
              summaries.push(JSON.parse(data));
            }
          } catch (e) {
            console.error('Error parsing summary:', e);
          }
        }
      }

      return summaries.sort((a, b) => b.timestamp - a.timestamp);
    } catch (error) {
      console.error('Error loading summaries:', error);
      return [];
    }
  }

  /**
   * Delete a summary from storage
   * @param {string} id - Summary ID to delete
   */
  async deleteSummary(id) {
    try {
      localStorage.removeItem(`${STORAGE_KEYS.summaryPrefix}${id}`);
      return true;
    } catch (error) {
      console.error('Error deleting summary:', error);
      return false;
    }
  }

  /**
   * Calculate statistics from summaries
   * @param {Array} summaries - Array of summaries
   * @returns {Object} - Statistics object
   */
  calculateStats(summaries) {
    const now = Date.now();
    const weekAgo = now - 7 * 24 * 60 * 60 * 1000;

    return {
      total: summaries.length,
      thisWeek: summaries.filter(s => s.timestamp > weekAgo).length
    };
  }
}

export default new StorageService();