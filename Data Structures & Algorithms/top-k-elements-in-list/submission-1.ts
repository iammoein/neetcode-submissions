class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const hashMap = new Map<number, number>();

        for (const num of nums) {
            hashMap.set(num, (hashMap.get(num) || 0) + 1);
        }

        const buckets: number[][] = Array.from({ length: nums.length + 1 }, () => []);

        for (const [num, freq] of hashMap.entries()) {
            buckets[freq].push(num);
        }

        const result = [];

        for (let i = buckets.length - 1; i > 0 && result.length < k; i--) {
            if (buckets[i].length) result.push(...buckets[i]);
        }

        return result;
    }
}
