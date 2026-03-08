/**
 * Min Stack
 *
 * Design a stack that supports push, pop, top, and retrieving the
 * minimum element in constant time.
 *
 * Example:
 *   const minStack = new MinStack();
 *   minStack.push(-2);
 *   minStack.push(0);
 *   minStack.push(-3);
 *   minStack.getMin();  // returns -3
 *   minStack.pop();
 *   minStack.top();     // returns 0
 *   minStack.getMin();  // returns -2
 *
 * Time Complexity: O(1) for all operations
 * Space Complexity: O(n)
 */
class MinStack {
  constructor() {
    this.stack = [];
    this.minStack = [];
  }

  push(val) {
    this.stack.push(val);
    const min = this.minStack.length === 0
      ? val
      : Math.min(val, this.minStack[this.minStack.length - 1]);
    this.minStack.push(min);
  }

  pop() {
    this.stack.pop();
    this.minStack.pop();
  }

  top() {
    return this.stack[this.stack.length - 1];
  }

  getMin() {
    return this.minStack[this.minStack.length - 1];
  }
}

module.exports = MinStack;
