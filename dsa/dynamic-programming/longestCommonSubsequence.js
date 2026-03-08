/**
 * Longest Common Subsequence
 *
 * Given two strings text1 and text2, return the length of their longest
 * common subsequence. A subsequence is a sequence that can be derived
 * from the string by deleting some (or no) characters without changing
 * the relative order of the remaining characters.
 *
 * Example:
 *   Input: text1 = "abcde", text2 = "ace"
 *   Output: 3  (The LCS is "ace")
 *
 * Time Complexity: O(m * n)
 * Space Complexity: O(m * n)
 */
function longestCommonSubsequence(text1, text2) {
  const m = text1.length;
  const n = text2.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (text1[i - 1] === text2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }

  return dp[m][n];
}

module.exports = longestCommonSubsequence;
