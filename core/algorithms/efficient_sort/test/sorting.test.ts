import { heapSort, mergeSort, quickSort, redBlackTreeSort } from "../src/efficient-sort.js";
import { expectCase } from "./expect-case.js";

type Sorter = (arr: number[] | null) => number[] | null;

type SortCase = {
  readonly name: string;
  readonly standardInputs: readonly (readonly number[])[];
  readonly standardOutputs: readonly (readonly number[])[];
};

const sortCases: readonly SortCase[] = [
  { name: "unordered sequence", standardInputs: [[12, 11, 13, 5, 6, 7]], standardOutputs: [[5, 6, 7, 11, 12, 13]] },
  { name: "sequence with duplicates", standardInputs: [[4, 10, 3, 5, 1, 4]], standardOutputs: [[1, 3, 4, 4, 5, 10]] },
  { name: "all equal", standardInputs: [[5, 5, 5]], standardOutputs: [[5, 5, 5]] },
  { name: "ascending", standardInputs: [[1, 2, 3, 4, 5]], standardOutputs: [[1, 2, 3, 4, 5]] },
  { name: "reverse-ordered sequence", standardInputs: [[9, 8, 7, 6, 5, 4]], standardOutputs: [[4, 5, 6, 7, 8, 9]] },
  { name: "odd and even sized sequences", standardInputs: [[3, 1, 2], [4, 2, 1, 3]], standardOutputs: [[1, 2, 3], [1, 2, 3, 4]] },
  { name: "sequence with negatives", standardInputs: [[0, -5, 7, -2, 3]], standardOutputs: [[-5, -2, 0, 3, 7]] },
  { name: "two elements", standardInputs: [[2, 1], [1, 2], [1, 1]], standardOutputs: [[1, 2], [1, 2], [1, 1]] },
  { name: "repeated negatives", standardInputs: [[-1, 0, -1]], standardOutputs: [[-1, -1, 0]] },
  { name: "single element and empty", standardInputs: [[1], []], standardOutputs: [[1], []] }
];

const sorters: readonly { readonly name: string; readonly sort: Sorter; readonly inPlace: boolean }[] = [
  { name: "quickSort", sort: quickSort, inPlace: true },
  { name: "mergeSort", sort: mergeSort, inPlace: false },
  { name: "heapSort", sort: heapSort, inPlace: true },
  { name: "redBlackTreeSort", sort: redBlackTreeSort, inPlace: false }
];

describe.each(sorters)("$name", ({ name, sort, inPlace }) => {
  test.each(sortCases)("should sort $name", ({ standardInputs, standardOutputs }) => {
    standardInputs.forEach((standardInput, index) => {
      const input = [...standardInput];
      const standardOutput = [...standardOutputs[index]!];
      const output = sort(input);
      const label = `${name} on [${standardInput}]`;

      expectCase(`${label} should return the sorted sequence`, output, standardOutput);
      expectCase(`${label} should preserve the length`, output?.length, standardInput.length);

      if (inPlace) {
        expectCase(`${label} should return the same container it mutated`, output === input, true);
        expectCase(`${label} should leave the input holding the output`, input, standardOutput);
      } else {
        expectCase(`${label} should return a different container`, output !== input, true);
        expectCase(`${label} should not alter its input`, input, [...standardInput]);
      }
    });
  });

  test("should return absent for absent input, distinct from present sequences", () => {
    expectCase(`${name} should return absent for absent input`, sort(null), null);
    expectCase(`${name} should return a present empty sequence for []`, sort([]), []);
    expectCase(`${name} should return [0] for [0]`, sort([0]), [0]);
    expectCase(`${name} should return [-1] for [-1]`, sort([-1]), [-1]);
  });
});
