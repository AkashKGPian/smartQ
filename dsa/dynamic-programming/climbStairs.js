/**
 * Climbing Stairs
 *
 * You are climbing a staircase. It takes n steps to reach the top.
 * Each time you can climb 1 or 2 steps. In how many distinct ways
 * can you climb to the top?
 *
 * Example:
 *   Input: n = 3
 *   Output: 3  (1+1+1, 1+2, 2+1)
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
function climbStairs(n) {
  if (n <= 2) return n;

  let prev2 = 1;
  let prev1 = 2;

  for (let i = 3; i <= n; i++) {
    const current = prev1 + prev2;
    prev2 = prev1;
    prev1 = current;
  }

  return prev1;
}

module.exports = climbStairs;
