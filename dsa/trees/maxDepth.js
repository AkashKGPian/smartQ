/**
 * Maximum Depth of Binary Tree
 *
 * Given the root of a binary tree, return its maximum depth.
 * The maximum depth is the number of nodes along the longest path
 * from the root node down to the farthest leaf node.
 *
 * Example:
 *   Input: root = [3,9,20,null,null,15,7]
 *   Output: 3
 *
 * Time Complexity: O(n)
 * Space Complexity: O(h) where h is the height of the tree
 */

class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function maxDepth(root) {
  if (root === null) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}

module.exports = { TreeNode, maxDepth };
