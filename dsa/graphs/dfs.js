/**
 * Depth-First Search (DFS)
 *
 * Traverse a graph by exploring as far as possible along each branch
 * before backtracking. The graph is represented as an adjacency list.
 *
 * Example:
 *   Input: graph = { 0: [1,2], 1: [2], 2: [3], 3: [] }, start = 0
 *   Output: [0, 1, 2, 3]
 *
 * Time Complexity: O(V + E)
 * Space Complexity: O(V)
 */
function dfs(graph, start) {
  const visited = new Set();
  const result = [];

  function explore(node) {
    visited.add(node);
    result.push(node);

    for (const neighbor of (graph[node] || [])) {
      if (!visited.has(neighbor)) {
        explore(neighbor);
      }
    }
  }

  explore(start);
  return result;
}

module.exports = dfs;
