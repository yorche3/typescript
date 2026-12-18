import { rbEmpty, rbInsert, rbRoot, rbToSequence, type RedBlackNodeView } from "../src/efficient-sort.js";
import { expectCase } from "./expect-case.js";

type Stats = { blackHeight: number; countSum: number };

const checkNode = (node: RedBlackNodeView | null, low: number, high: number): Stats | string => {
  if (node === null) return { blackHeight: 1, countSum: 0 };
  if (!(node.key > low && node.key < high)) return `key ${node.key} violates ancestor bounds (${low}, ${high})`;
  if (node.count <= 0) return `key ${node.key} has non-positive count`;
  if (node.color === "red" && (node.left?.color === "red" || node.right?.color === "red")) {
    return `red-red link at key ${node.key}`;
  }
  if (node.right?.color === "red") return `right-leaning red link at key ${node.key}`;
  const left = checkNode(node.left, low, node.key);
  if (typeof left === "string") return left;
  const right = checkNode(node.right, node.key, high);
  if (typeof right === "string") return right;
  if (left.blackHeight !== right.blackHeight) return `unequal black height at key ${node.key}`;
  return {
    blackHeight: left.blackHeight + (node.color === "black" ? 1 : 0),
    countSum: left.countSum + right.countSum + node.count
  };
};

const invariantViolation = (root: RedBlackNodeView | null, insertions: number): string | null => {
  if (root === null) return `root is absent after ${insertions} insertions`;
  if (root.color !== "black") return "root is not black";
  const stats = checkNode(root, -Infinity, Infinity);
  if (typeof stats === "string") return stats;
  return stats.countSum === insertions ? null : `count sum ${stats.countSum} differs from ${insertions} insertions`;
};

const insertionCases: readonly { readonly name: string; readonly standardInput: readonly number[] }[] = [
  { name: "left rotation [1, 2]", standardInput: [1, 2] },
  { name: "right rotation and colors [3, 2, 1]", standardInput: [3, 2, 1] },
  { name: "combined rotations [3, 1, 2]", standardInput: [3, 1, 2] },
  { name: "propagation [1..7]", standardInput: [1, 2, 3, 4, 5, 6, 7] },
  { name: "propagation reversed [7..1]", standardInput: [7, 6, 5, 4, 3, 2, 1] },
  { name: "counters [2, 2, 1, 3, 2]", standardInput: [2, 2, 1, 3, 2] }
];

describe("red-black tree", () => {
  test("should start empty", () => {
    const tree = rbEmpty();

    expectCase("an empty tree should have an absent root", rbRoot(tree), null);
    expectCase("an empty tree should emit a present empty sequence", rbToSequence(tree), []);
  });

  test.each(insertionCases)("should keep invariants after each insertion: $name", ({ name, standardInput }) => {
    const tree = rbEmpty();

    standardInput.forEach((value, index) => {
      rbInsert(tree, value);
      const step = `${name}: after inserting ${value} (insertion ${index + 1})`;

      expectCase(`${step} invariants should hold`, invariantViolation(rbRoot(tree), index + 1), null);
      expectCase(
        `${step} in-order should be sorted`,
        rbToSequence(tree),
        standardInput.slice(0, index + 1).sort((a, b) => a - b)
      );
    });
  });

  test("should aggregate duplicates into a single node counter", () => {
    const tree = rbEmpty();
    [2, 2, 1, 3, 2].forEach((value) => rbInsert(tree, value));
    const root = rbRoot(tree);

    expectCase("the root should hold key 2 with counter 3", [root?.key, root?.count], [2, 3]);
  });
});
