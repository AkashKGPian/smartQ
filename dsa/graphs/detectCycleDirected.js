/**
 * Detect Cycle in a Directed Graph
 *
 * Given a directed graph represented as an adjacency list, determine
 * whether the graph contains a cycle. Uses DFS with coloring
 * (WHITE=unvisited, GRAY=in-progress, BLACK=done).
 *
 * Example:
 *   Input: graph = { 0: [1], 1: [2], 2: [0] }
 *   Output: true  (0 -> 1 -> 2 -> 0 is a cycle)
 *
 *   Input: graph = { 0: [1], 1: [2], 2: [] }
 *   Output: false
 *
 * Time Complexity: O(V + E)
 * Space Complexity: O(V)
 */
function hasCycleDirected(graph) {
  const WHITE = 0, GRAY = 1, BLACK = 2;
  const color = {};

  for (const node of Object.keys(graph)) {
    color[node] = WHITE;
  }

  function dfs(node) {
    color[node] = GRAY;

    for (const neighbor of (graph[node] || [])) {
      if (color[neighbor] === GRAY) return true;
      if (color[neighbor] === WHITE && dfs(neighbor)) return true;
    }

    color[node] = BLACK;
    return false;
  }

  for (const node of Object.keys(graph)) {
    if (color[node] === WHITE) {
      if (dfs(node)) return true;
    }
  }

  return false;
}

module.exports = hasCycleDirected;
