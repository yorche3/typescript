export function expectCase<T>(caseName: string, actual: T, expected: T): void {
  expect({ caseName, output: actual }).toEqual({ caseName, output: expected });
}
