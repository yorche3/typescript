import { Graph } from "../src/index.js";

describe("Graph", () => {
  const withVertices = (...labels: number[]): Graph => {
    const graph = new Graph();
    for (const label of labels) graph.addVertex(label);
    return graph;
  };
  const counts = (graph: Graph) => ({ vertices: graph.vertexCount, edges: graph.edgeCount });

  test("create empty: Graph should be empty and fail queries", () => {
    const graph = new Graph();
    expect({
      isEmpty: graph.isEmpty,
      ...counts(graph),
      hasEdge: graph.hasEdge(10, 30),
      neighbors: graph.getNeighbors(10)
    }).toEqual({ isEmpty: true, vertices: 0, edges: 0, hasEdge: false, neighbors: null });
  });

  test("isolated vertex: Graph should hold one vertex with empty neighbours", () => {
    const graph = new Graph();
    const added = graph.addVertex(10);
    expect({ added, isEmpty: graph.isEmpty, ...counts(graph), neighbors: graph.getNeighbors(10) }).toEqual({
      added: true,
      isEmpty: false,
      vertices: 1,
      edges: 0,
      neighbors: []
    });
  });

  test("nonconsecutive labels and directed edge: Graph should keep direction", () => {
    const graph = withVertices(10, 70);
    const added = graph.addEdge(10, 70);
    expect({
      added,
      forward: graph.hasEdge(10, 70),
      reverse: graph.hasEdge(70, 10),
      ...counts(graph)
    }).toEqual({ added: true, forward: true, reverse: false, vertices: 2, edges: 1 });
  });

  test("duplicate vertex preserves adjacency: Graph should keep neighbours of 10", () => {
    const graph = withVertices(10, 30);
    const results = [graph.addEdge(10, 30), graph.addVertex(10)];
    expect({ results, ...counts(graph), neighbors: graph.getNeighbors(10) }).toEqual({
      results: [true, true],
      vertices: 2,
      edges: 1,
      neighbors: [30]
    });
  });

  test("duplicate edge: Graph should count a repeated edge once", () => {
    const graph = withVertices(10, 30);
    const results = [graph.addEdge(10, 30), graph.addEdge(10, 30)];
    expect({ results, ...counts(graph), neighbors: graph.getNeighbors(10) }).toEqual({
      results: [true, true],
      vertices: 2,
      edges: 1,
      neighbors: [30]
    });
  });

  test("missing endpoint without mutation: Graph should fail and stay unchanged", () => {
    const graph = withVertices(10, 30);
    graph.addEdge(10, 30);
    const results = [graph.addEdge(10, 99), graph.addEdge(99, 10), graph.addEdge(98, 99), graph.addEdge(99, 99)];
    expect({
      results,
      ...counts(graph),
      neighbors10: graph.getNeighbors(10),
      neighbors30: graph.getNeighbors(30),
      attempted: [graph.hasEdge(10, 99), graph.hasEdge(99, 10), graph.hasEdge(98, 99), graph.hasEdge(99, 99)],
      missing: [graph.getNeighbors(98), graph.getNeighbors(99)]
    }).toEqual({
      results: [false, false, false, false],
      vertices: 2,
      edges: 1,
      neighbors10: [30],
      neighbors30: [],
      attempted: [false, false, false, false],
      missing: [null, null]
    });
  });

  test("sorted neighbours and counts: Graph should list neighbours in ascending order", () => {
    const graph = withVertices(10, 30, 50, 70);
    const results = [graph.addEdge(10, 70), graph.addEdge(10, 30), graph.addEdge(10, 50), graph.addEdge(30, 50)];
    expect({
      results,
      neighbors: [10, 30, 50, 70].map((label) => graph.getNeighbors(label)),
      ...counts(graph)
    }).toEqual({
      results: [true, true, true, true],
      neighbors: [[30, 50, 70], [50], [], []],
      vertices: 4,
      edges: 4
    });
  });

  test("missing-edge query: Graph should fail has_edge without edges", () => {
    const graph = withVertices(10, 30);
    expect({ hasEdge: graph.hasEdge(10, 30), ...counts(graph), isEmpty: graph.isEmpty }).toEqual({
      hasEdge: false,
      vertices: 2,
      edges: 0,
      isEmpty: false
    });
  });

  test("neighbours of missing vertex: Graph should fail distinctly from empty neighbours", () => {
    const graph = withVertices(10);
    expect({ missing: graph.getNeighbors(99), existing: graph.getNeighbors(10), ...counts(graph) }).toEqual({
      missing: null,
      existing: [],
      vertices: 1,
      edges: 0
    });
  });

  test("self-loop and duplicate: Graph should hold one loop edge", () => {
    const graph = withVertices(10);
    const results = [graph.addEdge(10, 10), graph.addEdge(10, 10)];
    expect({ results, loop: graph.hasEdge(10, 10), neighbors: graph.getNeighbors(10), ...counts(graph) }).toEqual({
      results: [true, true],
      loop: true,
      neighbors: [10],
      vertices: 1,
      edges: 1
    });
  });

  test("neighbour-result isolation: Graph should not be changed by returned arrays", () => {
    const graph = withVertices(10, 30, 50);
    graph.addEdge(10, 30);
    const saved = graph.getNeighbors(10);
    const copy = graph.getNeighbors(10);
    copy?.push(99);
    graph.addEdge(10, 50);
    expect({ saved, fresh: graph.getNeighbors(10), ...counts(graph) }).toEqual({
      saved: [30],
      fresh: [30, 50],
      vertices: 3,
      edges: 2
    });
  });
});
