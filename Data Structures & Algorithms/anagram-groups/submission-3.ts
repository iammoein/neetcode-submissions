class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const lookup = new Map<string, string[]>();

        for (const str of strs) {
            const arr = new Array(26).fill(0);
            for (let i = 0; i < str.length; i++) {
                arr[str.charCodeAt(i) - 97]++;
            }

            const key = arr.join("#");

            if (!lookup.has(key)) {
                lookup.set(key, []);
            }
            lookup.get(key)?.push(str);
        }

        return Array.from(lookup.values());
    }
}
