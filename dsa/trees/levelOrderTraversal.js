/**
 * Binary Tree Level Order Traversal
 *
 * Given the root of a binary tree, return the level order traversal
 * of its nodes' values (i.e., from left to right, level by level).
 *
 * Example:
 *   Input: root = [3,9,20,null,null,15,7]
 *   Output: [[3],[9,20],[15,7]]
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */

const { TreeNode } = require('./maxDepth');

function levelOrderTraversal(root) {
  if (root === null) return [];

  const result = [];
  let queue = [root];

  while (queue.length > 0) {
    const level = [];
    const nextQueue = [];

    for (let i = 0; i < queue.length; i++) {
      const node = queue[i];
      level.push(node.val);
      if (node.left) nextQueue.push(node.left);
      if (node.right) nextQueue.push(node.right);
    }

    result.push(level);
    queue = nextQueue;
  }

  return result;
}

module.exports = { TreeNode, levelOrderTraversal };
