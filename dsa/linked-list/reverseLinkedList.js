/**
 * Reverse a Linked List
 *
 * Given the head of a singly linked list, reverse the list and return
 * the reversed list's head.
 *
 * Example:
 *   Input: 1 -> 2 -> 3 -> 4 -> 5
 *   Output: 5 -> 4 -> 3 -> 2 -> 1
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */

class ListNode {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}

function reverseLinkedList(head) {
  let prev = null;
  let current = head;

  while (current !== null) {
    const next = current.next;
    current.next = prev;
    prev = current;
    current = next;
  }

  return prev;
}

module.exports = { ListNode, reverseLinkedList };
