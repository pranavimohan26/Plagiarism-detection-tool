/**
 * Plagiarism Detection Core Logic
 * Ported from Python implementation (Longest Common Subsequence - LCS)
 */

/**
 * Convert text to lowercase and split into word tokens.
 * Strips punctuation so 'Hello,' and 'hello' are treated identically.
 * @param {string} text 
 * @returns {string[]}
 */
export const tokenize = (text) => {
    if (!text) return [];
    // \b[a-z0-9]+\b equivalent regex in JS
    const words = text.toLowerCase().match(/\b[a-z0-9]+\b/g);
    return words || [];
};

/**
 * Compute the LCS length between two token arrays using bottom-up DP.
 * Space-optimised to O(min(m, n)).
 * @param {string[]} tokens1 
 * @param {string[]} tokens2 
 * @returns {number}
 */
export const lcsLength = (tokens1, tokens2) => {
    const m = tokens1.length;
    const n = tokens2.length;
    if (m === 0 || n === 0) return 0;

    // Ensure n is the smaller array for space optimisation
    if (m < n) return lcsLength(tokens2, tokens1);

    let prev = new Array(n + 1).fill(0);
    let curr = new Array(n + 1).fill(0);

    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            if (tokens1[i - 1] === tokens2[j - 1]) {
                curr[j] = prev[j - 1] + 1;
            } else {
                curr[j] = Math.max(prev[j], curr[j - 1]);
            }
        }
        prev = [...curr];
        curr.fill(0);
    }

    return prev[n];
};

/**
 * Calculate similarity using the Sørensen–Dice-inspired formula:
 * Similarity (%) = (2 × LCS_length) / (len1 + len2) × 100
 * @param {number} lcsLen 
 * @param {number} len1 
 * @param {number} len2 
 * @returns {number}
 */
export const calculateSimilarity = (lcsLen, len1, len2) => {
    const total = len1 + len2;
    if (total === 0) return 0;
    return (2 * lcsLen / total) * 100;
};

/**
 * Return the set of words that appear in both token lists.
 * @param {string[]} tokens1 
 * @param {string[]} tokens2 
 * @returns {string[]}
 */
export const getMatchingWords = (tokens1, tokens2) => {
    const set1 = new Set(tokens1);
    const set2 = new Set(tokens2);
    const common = tokens1.filter(token => set2.has(token));
    return [...new Set(common)]; // Unique matching words
};
