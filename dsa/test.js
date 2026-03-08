/**
 * Test suite for all DSA solutions.
 * Run with: node dsa/test.js
 */

let passed = 0;
let failed = 0;

function assert(condition, testName) {
  if (condition) {
    console.log(`  ✓ ${testName}`);
    passed++;
  } else {
    console.log(`  ✗ ${testName}`);
    failed++;
  }
}

function deepEqual(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}

// ─── Arrays ──────────────────────────────────────────────────────────
console.log('\n📦 Arrays');

const twoSum = require('./arrays/twoSum');
assert(deepEqual(twoSum([2, 7, 11, 15], 9), [0, 1]), 'twoSum: basic case');
assert(deepEqual(twoSum([3, 2, 4], 6), [1, 2]), 'twoSum: non-adjacent');
assert(deepEqual(twoSum([3, 3], 6), [0, 1]), 'twoSum: duplicate values');

const maxSubarraySum = require('./arrays/maxSubarraySum');
assert(maxSubarraySum([-2, 1, -3, 4, -1, 2, 1, -5, 4]) === 6, 'maxSubarraySum: mixed values');
assert(maxSubarraySum([1]) === 1, 'maxSubarraySum: single element');
assert(maxSubarraySum([-1, -2, -3]) === -1, 'maxSubarraySum: all negative');

const mergeSortedArrays = require('./arrays/mergeSortedArrays');
assert(deepEqual(mergeSortedArrays([1, 3, 5], [2, 4, 6]), [1, 2, 3, 4, 5, 6]), 'mergeSortedArrays: basic');
assert(deepEqual(mergeSortedArrays([], [1, 2]), [1, 2]), 'mergeSortedArrays: one empty');
assert(deepEqual(mergeSortedArrays([], []), []), 'mergeSortedArrays: both empty');

// ─── Linked Lists ────────────────────────────────────────────────────
console.log('\n🔗 Linked Lists');

const { ListNode, reverseLinkedList } = require('./linked-list/reverseLinkedList');

function listToArray(head) {
  const arr = [];
  while (head) { arr.push(head.val); head = head.next; }
  return arr;
}

function arrayToList(arr) {
  if (arr.length === 0) return null;
  const head = new ListNode(arr[0]);
  let current = head;
  for (let i = 1; i < arr.length; i++) {
    current.next = new ListNode(arr[i]);
    current = current.next;
  }
  return head;
}

const rev = reverseLinkedList(arrayToList([1, 2, 3, 4, 5]));
assert(deepEqual(listToArray(rev), [5, 4, 3, 2, 1]), 'reverseLinkedList: basic');
assert(reverseLinkedList(null) === null, 'reverseLinkedList: null');

const { hasCycle } = require('./linked-list/detectCycle');
const cycleNode = new ListNode(2, new ListNode(0, new ListNode(-4)));
cycleNode.next.next.next = cycleNode;
assert(hasCycle(cycleNode) === true, 'hasCycle: has cycle');
assert(hasCycle(arrayToList([1, 2, 3])) === false, 'hasCycle: no cycle');

const { mergeTwoSortedLists } = require('./linked-list/mergeTwoSortedLists');
const merged = mergeTwoSortedLists(arrayToList([1, 2, 4]), arrayToList([1, 3, 4]));
assert(deepEqual(listToArray(merged), [1, 1, 2, 3, 4, 4]), 'mergeTwoSortedLists: basic');
assert(mergeTwoSortedLists(null, null) === null, 'mergeTwoSortedLists: both null');

// ─── Stack & Queue ───────────────────────────────────────────────────
console.log('\n📚 Stack & Queue');

const isValidParentheses = require('./stack-and-queue/validParentheses');
assert(isValidParentheses('()[]{}') === true, 'validParentheses: valid mixed');
assert(isValidParentheses('(]') === false, 'validParentheses: mismatch');
assert(isValidParentheses('') === true, 'validParentheses: empty');
assert(isValidParentheses('((()))') === true, 'validParentheses: nested');

const MinStack = require('./stack-and-queue/minStack');
const ms = new MinStack();
ms.push(-2); ms.push(0); ms.push(-3);
assert(ms.getMin() === -3, 'MinStack: getMin after pushes');
ms.pop();
assert(ms.top() === 0, 'MinStack: top after pop');
assert(ms.getMin() === -2, 'MinStack: getMin after pop');

const QueueUsingStacks = require('./stack-and-queue/queueUsingStacks');
const q = new QueueUsingStacks();
q.push(1); q.push(2);
assert(q.peek() === 1, 'QueueUsingStacks: peek');
assert(q.pop() === 1, 'QueueUsingStacks: pop');
assert(q.empty() === false, 'QueueUsingStacks: not empty');
q.pop();
assert(q.empty() === true, 'QueueUsingStacks: empty after pops');

// ─── Trees ───────────────────────────────────────────────────────────
console.log('\n🌲 Trees');

const { TreeNode, maxDepth } = require('./trees/maxDepth');
const tree1 = new TreeNode(3,
  new TreeNode(9),
  new TreeNode(20, new TreeNode(15), new TreeNode(7))
);
assert(maxDepth(tree1) === 3, 'maxDepth: depth 3');
assert(maxDepth(null) === 0, 'maxDepth: null tree');
assert(maxDepth(new TreeNode(1)) === 1, 'maxDepth: single node');

const { levelOrderTraversal } = require('./trees/levelOrderTraversal');
assert(deepEqual(levelOrderTraversal(tree1), [[3], [9, 20], [15, 7]]), 'levelOrderTraversal: basic');
assert(deepEqual(levelOrderTraversal(null), []), 'levelOrderTraversal: null');

const { isValidBST } = require('./trees/validateBST');
const validBST = new TreeNode(2, new TreeNode(1), new TreeNode(3));
assert(isValidBST(validBST) === true, 'isValidBST: valid');
const invalidBST = new TreeNode(5,
  new TreeNode(1),
  new TreeNode(4, new TreeNode(3), new TreeNode(6))
);
assert(isValidBST(invalidBST) === false, 'isValidBST: invalid');

// ─── Sorting & Searching ────────────────────────────────────────────
console.log('\n🔍 Sorting & Searching');

const binarySearch = require('./sorting-and-searching/binarySearch');
assert(binarySearch([-1, 0, 3, 5, 9, 12], 9) === 4, 'binarySearch: found');
assert(binarySearch([-1, 0, 3, 5, 9, 12], 2) === -1, 'binarySearch: not found');
assert(binarySearch([], 1) === -1, 'binarySearch: empty array');

const mergeSort = require('./sorting-and-searching/mergeSort');
assert(deepEqual(mergeSort([38, 27, 43, 3, 9, 82, 10]), [3, 9, 10, 27, 38, 43, 82]), 'mergeSort: basic');
assert(deepEqual(mergeSort([]), []), 'mergeSort: empty');
assert(deepEqual(mergeSort([1]), [1]), 'mergeSort: single element');

const quickSort = require('./sorting-and-searching/quickSort');
assert(deepEqual(quickSort([10, 7, 8, 9, 1, 5]), [1, 5, 7, 8, 9, 10]), 'quickSort: basic');
assert(deepEqual(quickSort([]), []), 'quickSort: empty');
assert(deepEqual(quickSort([3, 1, 2]), [1, 2, 3]), 'quickSort: small array');

// ─── Dynamic Programming ────────────────────────────────────────────
console.log('\n🧮 Dynamic Programming');

const climbStairs = require('./dynamic-programming/climbStairs');
assert(climbStairs(2) === 2, 'climbStairs: n=2');
assert(climbStairs(3) === 3, 'climbStairs: n=3');
assert(climbStairs(5) === 8, 'climbStairs: n=5');

const longestCommonSubsequence = require('./dynamic-programming/longestCommonSubsequence');
assert(longestCommonSubsequence('abcde', 'ace') === 3, 'LCS: basic');
assert(longestCommonSubsequence('abc', 'def') === 0, 'LCS: no common');
assert(longestCommonSubsequence('abc', 'abc') === 3, 'LCS: identical');

const knapsack = require('./dynamic-programming/knapsack');
assert(knapsack([60, 100, 120], [10, 20, 30], 50) === 220, 'knapsack: basic');
assert(knapsack([10, 20], [5, 10], 0) === 0, 'knapsack: zero capacity');
assert(knapsack([], [], 10) === 0, 'knapsack: no items');

// ─── Graphs ──────────────────────────────────────────────────────────
console.log('\n🕸️  Graphs');

const bfs = require('./graphs/bfs');
assert(deepEqual(bfs({ 0: [1, 2], 1: [2], 2: [0, 3], 3: [3] }, 2), [2, 0, 3, 1]), 'bfs: basic');
assert(deepEqual(bfs({ 0: [] }, 0), [0]), 'bfs: single node');

const dfs = require('./graphs/dfs');
assert(deepEqual(dfs({ 0: [1, 2], 1: [2], 2: [3], 3: [] }, 0), [0, 1, 2, 3]), 'dfs: basic');
assert(deepEqual(dfs({ 0: [] }, 0), [0]), 'dfs: single node');

const hasCycleDirected = require('./graphs/detectCycleDirected');
assert(hasCycleDirected({ 0: [1], 1: [2], 2: [0] }) === true, 'detectCycleDirected: has cycle');
assert(hasCycleDirected({ 0: [1], 1: [2], 2: [] }) === false, 'detectCycleDirected: no cycle');

// ─── Summary ─────────────────────────────────────────────────────────
console.log(`\n${'─'.repeat(50)}`);
console.log(`Results: ${passed} passed, ${failed} failed, ${passed + failed} total`);
if (failed > 0) {
  process.exit(1);
} else {
  console.log('✅ All tests passed!\n');
}
