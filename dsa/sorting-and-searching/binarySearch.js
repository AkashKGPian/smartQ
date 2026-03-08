/**
 * Binary Search
 *
 * Given a sorted array of integers nums and an integer target, return
 * the index of target if found, otherwise return -1.
 *
 * Example:
 *   Input: nums = [-1,0,3,5,9,12], target = 9
 *   Output: 4
 *
 *   Input: nums = [-1,0,3,5,9,12], target = 2
 *   Output: -1
 *
 * Time Complexity: O(log n)
 * Space Complexity: O(1)
 */
function binarySearch(nums, target) {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (nums[mid] === target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }

  return -1;
}

module.exports = binarySearch;
