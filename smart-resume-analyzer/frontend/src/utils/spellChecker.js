/**
 * Robust Spell and Grammar Checker using LanguageTool API
 */
class SpellChecker {
  constructor() {
    this.apiEndpoint = 'https://api.languagetoolplus.com/v2/check';
    this.dictionary = new Set(JSON.parse(localStorage.getItem('user_dictionary') || '[]'));
    this.cache = new Map();
  }

  async check(text, lang = 'en-US') {
    if (!text || text.trim().length < 3) return [];

    // Check cache
    if (this.cache.has(text)) return this.cache.get(text);

    try {
      const params = new URLSearchParams();
      params.append('text', text);
      params.append('language', lang);

      const response = await fetch(this.apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Accept': 'application/json'
        },
        body: params.toString()
      });

      if (!response.ok) throw new Error('LanguageTool API error');

      const data = await response.json();

      // Filter out ignored words (user dictionary)
      const matches = data.matches.filter(match => {
        const word = text.substring(match.offset, match.offset + match.length);
        return !this.dictionary.has(word.toLowerCase());
      });

      this.cache.set(text, matches);
      return matches;
    } catch (error) {
      console.error('Spellcheck failed:', error);
      return [];
    }
  }

  addToDictionary(word) {
    this.dictionary.add(word.toLowerCase());
    localStorage.setItem('user_dictionary', JSON.stringify([...this.dictionary]));
  }

  calculateScores(matches, textLength) {
    if (textLength === 0) return { grammar: 100, spelling: 100, readability: 100 };

    const spellingErrors = matches.filter(m => m.rule.issueType === 'misspelling').length;
    const grammarErrors = matches.length - spellingErrors;

    const spellingScore = Math.max(0, 100 - (spellingErrors * 5));
    const grammarScore = Math.max(0, 100 - (grammarErrors * 8));

    // Simple Flesch-Kincaid-like proxy for readability
    const wordCount = textLength / 5; // average word length
    const readabilityScore = Math.min(100, Math.max(30, 100 - (matches.length * 2)));

    return {
      spelling: spellingScore,
      grammar: grammarScore,
      readability: Math.round(readabilityScore)
    };
  }
}

export const spellChecker = new SpellChecker();
