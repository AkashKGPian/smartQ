/**
 * Detect Cycle in a Linked List (Floyd's Cycle Detection)
 *
 * Given head of a linked list, determine if the linked list has a cycle.
 * A cycle exists if some node can be reached again by continuously
 * following the next pointer.
 *
 * Example:
 *   Input: 3 -> 2 -> 0 -> -4 -> (back to 2)
 *   Output: true
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */

const { ListNode } = require('./reverseLinkedList');

function hasCycle(head) {
  let slow = head;
  let fast = head;

  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) {
      return true;
    }
  }

  return false;
}

module.exports = { ListNode, hasCycle };
