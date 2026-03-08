/**
 * Quick Sort
 *
 * Sort an array using the quick sort algorithm (divide and conquer).
 * Picks a pivot and partitions the array around it.
 *
 * Example:
 *   Input: [10, 7, 8, 9, 1, 5]
 *   Output: [1, 5, 7, 8, 9, 10]
 *
 * Time Complexity: O(n log n) average, O(n^2) worst case
 * Space Complexity: O(log n) average
 */
function quickSort(arr) {
  if (arr.length <= 1) return arr;

  const pivot = arr[arr.length - 1];
  const left = [];
  const right = [];

  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] <= pivot) {
      left.push(arr[i]);
    } else {
      right.push(arr[i]);
    }
  }

  return [...quickSort(left), pivot, ...quickSort(right)];
}

module.exports = quickSort;
