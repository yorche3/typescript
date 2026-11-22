import { Node } from "./node.js";

export class TreeNode extends Node {
  #left: TreeNode | null = null;
  #right: TreeNode | null = null;

  constructor(value: number) {
    super(value);
  }

  get left(): TreeNode | null {
    return this.#left;
  }

  get right(): TreeNode | null {
    return this.#right;
  }

  set left(node: TreeNode | null) {
    this.#left = node;
  }

  set right(node: TreeNode | null) {
    this.#right = node;
  }
}
