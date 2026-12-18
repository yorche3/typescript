import { heapBuild, siftDown } from "../src/efficient-sort.js";
import { expectCase } from "./expect-case.js";

const isMaxHeap = (arr: readonly number[], n: number): boolean => {
  for (let child = 1; child < n; child++) {
    if (arr[Math.floor((child - 1) / 2)]! < arr[child]!) return false;
  }
  return true;
};

const sortedCopy = (arr: readonly number[]): number[] => [...arr].sort((a, b) => a - b);

const heapInputs: readonly { readonly name: string; readonly standardInput: readonly number[] }[] = [
  { name: "even size", standardInput: [3, 9, 1, 7, 5, 8] },
  { name: "even size with a node having only a left child", standardInput: [2, 4, 6, 8] },
  { name: "even size with duplicates and negatives", standardInput: [-1, 5, -1, 0, 5, 3, 3, -7] },
  { name: "odd size reverse-ordered", standardInput: [9, 8, 7, 6, 5, 4, 3] },
  { name: "single element", standardInput: [1] }
];

describe("heap", () => {
  test.each(heapInputs)("heapBuild should build a max-heap: $name", ({ name, standardInput }) => {
    const built = heapBuild([...standardInput]);

    expectCase(`${name}: heapBuild should return a sequence`, built === null, false);
    expectCase(`${name}: parent should be >= children after build`, isMaxHeap(built ?? [], built?.length ?? 0), true);
    expectCase(`${name}: build should preserve the multiset`, sortedCopy(built ?? []), sortedCopy(standardInput));
  });

  test.each(heapInputs)("successive extraction should keep invariants: $name", ({ name, standardInput }) => {
    const arr = heapBuild([...standardInput]) ?? [];
    const expectedSorted = sortedCopy(standardInput);

    expectCase(`${name}: heapBuild should keep the length`, arr.length, standardInput.length);
    for (let active = arr.length; active > 1; active--) {
      const last = active - 1;
      const top = arr[0]!;
      arr[0] = arr[last]!;
      arr[last] = top;
      const result = siftDown(arr, last, 0);
      const step = `${name}: active size ${last}`;

      expectCase(`${step} siftDown should return the sequence`, result === arr, true);
      expectCase(`${step} parent should be >= children`, isMaxHeap(arr, last), true);
      expectCase(`${step} suffix should be sorted and final`, arr.slice(last), expectedSorted.slice(last));
      expectCase(`${step} prefix values should be <= suffix`, Math.max(...arr.slice(0, last)) <= arr[last]!, true);
    }
    expectCase(`${name}: final sequence should be sorted`, arr, expectedSorted);
  });

  test("siftDown should repair a small root by swapping with the larger child", () => {
    const arr = [1, 9, 8, 3, 4];
    siftDown(arr, 5, 0);

    expectCase("siftDown should move the small root below its larger child", arr, [9, 4, 8, 3, 1]);
  });

  test("should return absent for absent input and invalid indices without mutating", () => {
    const standardInput = [1, 2, 3];
    const arr = [...standardInput];

    expectCase("heapBuild should return absent for absent input", heapBuild(null), null);
    expectCase("siftDown should return absent for absent input", siftDown(null, 0, 0), null);
    expectCase("siftDown should reject a negative root", siftDown(arr, 3, -1), null);
    expectCase("siftDown should reject root >= n", siftDown(arr, 3, 3), null);
    expectCase("siftDown should reject n > size", siftDown(arr, 4, 0), null);
    expectCase("invalid siftDown calls should not mutate the sequence", arr, standardInput);
    expectCase("heapBuild should return a present empty sequence for []", heapBuild([]), []);
  });
});
