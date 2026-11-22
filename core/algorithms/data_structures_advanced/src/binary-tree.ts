import { TreeNode } from "./tree-node.js";

export class BinaryTree {
  #root: TreeNode | null = null;
  #count: number = 0;

  constructor() {}

  insert(value: number): boolean {
    if (this.#root === null) {
      this.#root = new TreeNode(value);
      this.#count++;
      return true;
    }
    let current = this.#root;
    while (true) {
      if (value === current.value) {
        return true;
      } else if (value < current.value) {
        if (current.left === null) {
          current.left = new TreeNode(value);
          this.#count++;
          return true;
        }
        current = current.left;
      } else {
        if (current.right === null) {
          current.right = new TreeNode(value);
          this.#count++;
          return true;
        }
        current = current.right;
      }
    }
  }

  contains(value: number): boolean {
    let current = this.#root;
    while (current !== null) {
      if (value === current.value) {
        return true;
      } else if (value < current.value) {
        current = current.left;
      } else {
        current = current.right;
      }
    }
    return false;
  }

  get isEmpty(): boolean {
    return this.#count === 0;
  }

  get size(): number {
    return this.#count;
  }
}
