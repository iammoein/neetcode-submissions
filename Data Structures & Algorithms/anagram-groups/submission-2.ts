class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const hashMap = new Map<string, string[]>();

        for (const str of strs) {
            const word = str.split("").sort().join("");

            if (!hashMap.has(word)) {
                hashMap.set(word, []);
            }

            hashMap.get(word)?.push(str);
        }

        return Array.from(hashMap.values());
    }
}
