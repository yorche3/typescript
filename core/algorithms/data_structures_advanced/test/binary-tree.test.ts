import { BinaryTree } from "../src/index.js";

describe("BinaryTree", () => {
  const missingValue = 99;

  const build = (values: readonly number[]): { tree: BinaryTree; results: boolean[] } => {
    const tree = new BinaryTree();
    return { tree, results: values.map((value) => tree.insert(value)) };
  };

  test("create empty: BinaryTree should be empty with size 0 and no 50", () => {
    const tree = new BinaryTree();
    expect({ isEmpty: tree.isEmpty, size: tree.size, contains: tree.contains(50) }).toEqual({
      isEmpty: true,
      size: 0,
      contains: false
    });
  });

  test("insert the root: BinaryTree should accept 50 and report size 1", () => {
    const { tree, results } = build([50]);
    expect({ results, size: tree.size, isEmpty: tree.isEmpty, contains: tree.contains(50) }).toEqual({
      results: [true],
      size: 1,
      isEmpty: false,
      contains: true
    });
  });

  test("insert lower and higher: BinaryTree should hold 50, 30 and 70", () => {
    const { tree, results } = build([50, 30, 70]);
    expect({
      results,
      size: tree.size,
      contains: [50, 30, 70].map((value) => tree.contains(value))
    }).toEqual({ results: [true, true, true], size: 3, contains: [true, true, true] });
  });

  test("multilevel branches: BinaryTree should hold five values across levels", () => {
    const values = [50, 30, 70, 20, 40];
    const { tree, results } = build(values);
    expect({
      results,
      contains: values.map((value) => tree.contains(value)),
      size: tree.size
    }).toEqual({ results: values.map(() => true), contains: values.map(() => true), size: 5 });
  });

  test("missing value in nonempty tree: BinaryTree should fail 99 and keep 50", () => {
    const { tree } = build([50]);
    expect({
      missing: tree.contains(missingValue),
      size: tree.size,
      present: tree.contains(50)
    }).toEqual({ missing: false, size: 1, present: true });
  });

  test("idempotent duplicate: BinaryTree should accept a repeated 30 without growing", () => {
    const { tree, results } = build([50, 30, 70, 30]);
    expect({
      results,
      size: tree.size,
      contains: [50, 30, 70].map((value) => tree.contains(value))
    }).toEqual({ results: [true, true, true, true], size: 3, contains: [true, true, true] });
  });

  test("ordered insertions: BinaryTree should hold ascending values and miss 99", () => {
    const values = [20, 30, 40, 50, 70];
    const { tree, results } = build(values);
    expect({
      results,
      size: tree.size,
      contains: values.map((value) => tree.contains(value)),
      missing: tree.contains(missingValue)
    }).toEqual({
      results: values.map(() => true),
      size: 5,
      contains: values.map(() => true),
      missing: false
    });
  });
});
