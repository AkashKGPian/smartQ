/**
 * Breadth-First Search (BFS)
 *
 * Traverse a graph level by level starting from a given source node.
 * The graph is represented as an adjacency list.
 *
 * Example:
 *   Input: graph = { 0: [1,2], 1: [2], 2: [0,3], 3: [3] }, start = 2
 *   Output: [2, 0, 3, 1]
 *
 * Time Complexity: O(V + E)
 * Space Complexity: O(V)
 */
function bfs(graph, start) {
  const visited = new Set();
  const result = [];
  const queue = [start];
  let front = 0;
  visited.add(start);

  while (front < queue.length) {
    const node = queue[front++];
    result.push(node);

    for (const neighbor of (graph[node] || [])) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }

  return result;
}

module.exports = bfs;
