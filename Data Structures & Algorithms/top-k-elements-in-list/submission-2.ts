class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const lookup: Record<string, number> = {};

        for (let num of nums) {
            lookup[num] = (lookup[num] || 0) + 1;
        }

        const buckets: number[][] = Array.from({ length: nums.length + 1 }, () => []);

        for (const [num, freq] of Object.entries(lookup)) {
            buckets[freq].push(Number(num));
        }

        const result: number[] = [];

        for (let i = buckets.length - 1; i > 0 && result.length < k; i--) {
            if (buckets[i].length) {
                result.push(...buckets[i]);
            }
        }

        return result;
    }
}
