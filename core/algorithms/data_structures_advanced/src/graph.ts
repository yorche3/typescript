import { Node } from "./node.js";

class GraphNode extends Node {
  #neighbors: number[] = [];
  #next_vertex: GraphNode | null = null;

  constructor(label: number) {
    super(label);
  }

  get label(): number {
    return this.value;
  }

  get neighbors(): readonly number[] {
    return this.#neighbors;
  }
  get nextVertex(): GraphNode | null {
    return this.#next_vertex;
  }
  set nextVertex(vertex: GraphNode | null) {
    this.#next_vertex = vertex;
  }

  // 1 si `v` ya figura en la adyacencia; se recorre a mano, sin `includes`.
  hasNeighbor(v: number): boolean {
    for (const neighbor of this.#neighbors) {
      if (neighbor === v) {
        return true;
      }
    }
    return false;
  }

  // Inserta `v` en su posición creciente; devuelve si era nueva. La posición
  // se busca recorriendo la adyacencia a mano, sin `sort` ni `indexOf`.
  addNeighbor(v: number): boolean {
    let position = 0;
    while (
      position < this.#neighbors.length &&
      this.#neighbors[position]! < v
    ) {
      position++;
    }
    if (position < this.#neighbors.length && this.#neighbors[position] === v) {
      return false;
    }
    this.#neighbors.splice(position, 0, v);
    return true;
  }
}

export class Graph {
  #vertices: GraphNode | null = null;
  #vertexCount: number = 0;
  #edgeCount: number = 0;

  constructor() {}

  #findVertex(label: number): GraphNode | null {
    let current = this.#vertices;
    while (current !== null) {
      if (current.label === label) {
        return current;
      }
      current = current.nextVertex;
    }
    return null;
  }

  addVertex(label: number): boolean {
    if (this.#findVertex(label) !== null) {
      return true;
    }
    const newVertex = new GraphNode(label);
    newVertex.nextVertex = this.#vertices;
    this.#vertices = newVertex;
    this.#vertexCount++;
    return true;
  }

  addEdge(u: number, v: number): boolean {
    const vertexU = this.#findVertex(u);
    const vertexV = this.#findVertex(v);
    if (vertexU === null || vertexV === null) {
      return false;
    }
    // Una arista repetida o un bucle repetido también son éxito, pero solo
    // cuentan cuando la adyacencia era nueva.
    if (vertexU.addNeighbor(v)) {
      this.#edgeCount++;
    }
    return true;
  }

  hasEdge(u: number, v: number): boolean {
    const vertexU = this.#findVertex(u);
    if (vertexU === null) {
      return false;
    }
    return vertexU.hasNeighbor(v);
  }

  getNeighbors(u: number): number[] | null {
    const vertexU = this.#findVertex(u);
    if (vertexU === null) {
      return null;
    }
    return [...vertexU.neighbors];
  }

  get isEmpty(): boolean {
    return this.#vertexCount === 0;
  }

  get vertexCount(): number {
    return this.#vertexCount;
  }

  get edgeCount(): number {
    return this.#edgeCount;
  }
}
