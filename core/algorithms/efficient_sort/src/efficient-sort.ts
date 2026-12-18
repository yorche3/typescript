class RedBlackNode {
  key: number;
  count: number;
  color: "red" | "black";
  left: RedBlackNode | null;
  right: RedBlackNode | null;

  constructor(key: number) {
    this.key = key;
    this.count = 1;
    this.color = "red";
    this.left = null;
    this.right = null;
  }
}

export type RedBlackNodeView = {
  readonly key: number;
  readonly count: number;
  readonly color: "red" | "black";
  readonly left: RedBlackNodeView | null;
  readonly right: RedBlackNodeView | null;
};

export class RedBlackTree {
  #root: RedBlackNode | null = null;
}

export function quickSort(arr: number[] | null): number[] | null {
  return null;
}

export function mergeSort(arr: number[] | null): number[] | null {
  return null;
}

export function heapSort(arr: number[] | null): number[] | null {
  return null;
}

export function redBlackTreeSort(arr: number[] | null): number[] | null {
  return null;
}

export function heapBuild(arr: number[] | null): number[] | null {
  return null;
}

export function siftDown(
  arr: number[] | null,
  n: number,
  root: number,
): number[] | null {
  return null;
}

export function rbEmpty(): RedBlackTree {
  return new RedBlackTree();
}

export function rbInsert(tree: RedBlackTree, value: number): void {}

export function rbToSequence(tree: RedBlackTree): number[] | null {
  return null;
}

export function rbRoot(tree: RedBlackTree): RedBlackNodeView | null {
  return null;
}
