class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        const lookup: Record<string, number> = {};

        if (s.length !== t.length) return false;

        for (const char of s) {
            lookup[char] = (lookup[char] || 0) + 1;
        }

        for (const char of t) {
            if (!lookup[char]) return false;
            lookup[char]--;
        }

        return true;
    }
}
