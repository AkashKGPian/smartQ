/**
 * Implement Queue using Two Stacks
 *
 * Implement a FIFO queue using only two stacks. The queue should support
 * push (enqueue), pop (dequeue), peek, and empty operations.
 *
 * Example:
 *   const queue = new QueueUsingStacks();
 *   queue.push(1);
 *   queue.push(2);
 *   queue.peek();  // returns 1
 *   queue.pop();   // returns 1
 *   queue.empty(); // returns false
 *
 * Time Complexity: O(1) amortized for push and pop
 * Space Complexity: O(n)
 */
class QueueUsingStacks {
  constructor() {
    this.inStack = [];
    this.outStack = [];
  }

  push(x) {
    this.inStack.push(x);
  }

  pop() {
    this._moveToOut();
    return this.outStack.pop();
  }

  peek() {
    this._moveToOut();
    return this.outStack[this.outStack.length - 1];
  }

  empty() {
    return this.inStack.length === 0 && this.outStack.length === 0;
  }

  _moveToOut() {
    if (this.outStack.length === 0) {
      while (this.inStack.length > 0) {
        this.outStack.push(this.inStack.pop());
      }
    }
  }
}

module.exports = QueueUsingStacks;
