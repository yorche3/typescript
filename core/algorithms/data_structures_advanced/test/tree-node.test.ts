import { TreeNode } from "../src/index.js";

describe("TreeNode", () => {
  const parentValue = 10;
  const leftValue = 20;
  const rightValue = 30;

  const linkedParent = (): TreeNode => {
    const parent = new TreeNode(parentValue);
    parent.left = new TreeNode(leftValue);
    parent.right = new TreeNode(rightValue);
    return parent;
  };

  test("create a tree node: TreeNode should expose its value", () => {
    expect(new TreeNode(parentValue).value).toBe(parentValue);
  });

  test("absent initial links: TreeNode should start with absent left and right", () => {
    const node = new TreeNode(parentValue);
    expect({ left: node.left, right: node.right }).toEqual({ left: null, right: null });
  });

  test("link two children: TreeNode should expose both linked children", () => {
    const parent = linkedParent();
    expect({ left: parent.left?.value, right: parent.right?.value }).toEqual({
      left: leftValue,
      right: rightValue
    });
  });

  test("traverse each link: TreeNode should reach children whose links are absent", () => {
    const parent = linkedParent();
    expect({
      left: parent.left?.value,
      right: parent.right?.value,
      leftLinks: [parent.left?.left, parent.left?.right],
      rightLinks: [parent.right?.left, parent.right?.right]
    }).toEqual({
      left: leftValue,
      right: rightValue,
      leftLinks: [null, null],
      rightLinks: [null, null]
    });
  });

  test("unlink children: TreeNode should keep its value and the other child while unlinking", () => {
    const parent = linkedParent();
    parent.left = null;
    const afterLeft = { value: parent.value, left: parent.left, right: parent.right?.value };
    parent.right = null;
    const afterRight = { value: parent.value, left: parent.left, right: parent.right };
    expect({ afterLeft, afterRight }).toEqual({
      afterLeft: { value: parentValue, left: null, right: rightValue },
      afterRight: { value: parentValue, left: null, right: null }
    });
  });
});
