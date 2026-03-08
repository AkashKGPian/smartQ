/**
 * 0/1 Knapsack Problem
 *
 * Given n items with weights and values, and a knapsack with capacity W,
 * find the maximum value that can be put in the knapsack. Each item can
 * either be included or excluded (0/1 property).
 *
 * Example:
 *   Input: values = [60, 100, 120], weights = [10, 20, 30], capacity = 50
 *   Output: 220  (items 2 and 3: 100 + 120 = 220, weight 20 + 30 = 50)
 *
 * Time Complexity: O(n * W)
 * Space Complexity: O(n * W)
 */
function knapsack(values, weights, capacity) {
  const n = values.length;
  const dp = Array.from({ length: n + 1 }, () => Array(capacity + 1).fill(0));

  for (let i = 1; i <= n; i++) {
    for (let w = 0; w <= capacity; w++) {
      if (weights[i - 1] <= w) {
        dp[i][w] = Math.max(
          dp[i - 1][w],
          dp[i - 1][w - weights[i - 1]] + values[i - 1]
        );
      } else {
        dp[i][w] = dp[i - 1][w];
      }
    }
  }

  return dp[n][capacity];
}

module.exports = knapsack;
