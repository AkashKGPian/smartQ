/**
 * Validate Binary Search Tree
 *
 * Given the root of a binary tree, determine if it is a valid BST.
 * A valid BST is defined as:
 *   - The left subtree of a node contains only nodes with keys less than the node's key.
 *   - The right subtree of a node contains only nodes with keys greater than the node's key.
 *   - Both subtrees must also be valid BSTs.
 *
 * Example:
 *   Input: root = [2,1,3]
 *   Output: true
 *
 *   Input: root = [5,1,4,null,null,3,6]
 *   Output: false
 *
 * Time Complexity: O(n)
 * Space Complexity: O(h) where h is the height of the tree
 */

const { TreeNode } = require('./maxDepth');

function isValidBST(root, min = -Infinity, max = Infinity) {
  if (root === null) return true;

  if (root.val <= min || root.val >= max) return false;

  return isValidBST(root.left, min, root.val) &&
         isValidBST(root.right, root.val, max);
}

module.exports = { TreeNode, isValidBST };
