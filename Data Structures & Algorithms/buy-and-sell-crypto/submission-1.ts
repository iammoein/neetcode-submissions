class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        let start = 0;
        let end = 1;
        let temp = 0;

        while (end < prices.length) {
            if (prices[end] > prices[start]) {
                temp = Math.max(temp, prices[end] - prices[start]);
            } else {
                start = end;
            }
            end++;
        }
        return temp;
    }
}
