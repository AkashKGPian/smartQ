/**
 * Two Sum
 *
 * Given an array of integers nums and an integer target, return indices
 * of the two numbers such that they add up to target.
 * Each input has exactly one solution and you may not use the same element twice.
 *
 * Example:
 *   Input: nums = [2,7,11,15], target = 9
 *   Output: [0,1]  (because nums[0] + nums[1] = 2 + 7 = 9)
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }
  return [];
}

module.exports = twoSum;
