/**
 * Valid Parentheses
 *
 * Given a string s containing just the characters '(', ')', '{', '}',
 * '[' and ']', determine if the input string is valid.
 * A string is valid if:
 *   - Open brackets are closed by the same type of brackets.
 *   - Open brackets are closed in the correct order.
 *
 * Example:
 *   Input: s = "()[]{}"
 *   Output: true
 *
 *   Input: s = "(]"
 *   Output: false
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
function isValidParentheses(s) {
  const stack = [];
  const map = { ')': '(', '}': '{', ']': '[' };

  for (const char of s) {
    if (char === '(' || char === '{' || char === '[') {
      stack.push(char);
    } else {
      if (stack.length === 0 || stack[stack.length - 1] !== map[char]) {
        return false;
      }
      stack.pop();
    }
  }

  return stack.length === 0;
}

module.exports = isValidParentheses;
