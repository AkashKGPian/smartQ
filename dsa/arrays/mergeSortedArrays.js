/**
 * Merge Sorted Arrays
 *
 * Given two sorted integer arrays nums1 and nums2, merge them into a
 * single sorted array and return it.
 *
 * Example:
 *   Input: nums1 = [1,3,5], nums2 = [2,4,6]
 *   Output: [1,2,3,4,5,6]
 *
 * Time Complexity: O(n + m)
 * Space Complexity: O(n + m)
 */
function mergeSortedArrays(nums1, nums2) {
  const merged = [];
  let i = 0;
  let j = 0;

  while (i < nums1.length && j < nums2.length) {
    if (nums1[i] <= nums2[j]) {
      merged.push(nums1[i]);
      i++;
    } else {
      merged.push(nums2[j]);
      j++;
    }
  }

  while (i < nums1.length) {
    merged.push(nums1[i]);
    i++;
  }

  while (j < nums2.length) {
    merged.push(nums2[j]);
    j++;
  }

  return merged;
}

module.exports = mergeSortedArrays;
