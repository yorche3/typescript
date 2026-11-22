import { Node } from "./node.js";

class GraphNode extends Node {
  constructor(label: number) {
    super(label);
  }
}

export class Graph {
  constructor() {}

  addVertex(label: number): boolean {
    return false;
  }

  addEdge(u: number, v: number): boolean {
    return false;
  }

  hasEdge(u: number, v: number): boolean {
    return false;
  }

  getNeighbors(u: number): number[] | null {
    return null;
  }

  get isEmpty(): boolean {
    return false;
  }

  get vertexCount(): number {
    return 0;
  }

  get edgeCount(): number {
    return 0;
  }
}
