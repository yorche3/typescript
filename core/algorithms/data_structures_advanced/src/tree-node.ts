import { Node } from "./node.js";

export class TreeNode extends Node {
  constructor(value: number) {
    super(value);
  }

  get left(): TreeNode | null {
    return null;
  }

  get right(): TreeNode | null {
    return null;
  }

  set left(node: TreeNode | null) {}

  set right(node: TreeNode | null) {}
}
