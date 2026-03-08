/**
 * Merge Two Sorted Linked Lists
 *
 * Given the heads of two sorted linked lists, merge them into one sorted list.
 * The merged list should be made by splicing together the nodes of the two lists.
 *
 * Example:
 *   Input: 1 -> 2 -> 4, 1 -> 3 -> 4
 *   Output: 1 -> 1 -> 2 -> 3 -> 4 -> 4
 *
 * Time Complexity: O(n + m)
 * Space Complexity: O(1)
 */

const { ListNode } = require('./reverseLinkedList');

function mergeTwoSortedLists(l1, l2) {
  const dummy = new ListNode(0);
  let current = dummy;

  while (l1 !== null && l2 !== null) {
    if (l1.val <= l2.val) {
      current.next = l1;
      l1 = l1.next;
    } else {
      current.next = l2;
      l2 = l2.next;
    }
    current = current.next;
  }

  current.next = l1 !== null ? l1 : l2;
  return dummy.next;
}

module.exports = { ListNode, mergeTwoSortedLists };
